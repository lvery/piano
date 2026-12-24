/* Keys advance timed slices; the last slice carries on through the rest of the song. */
(function () {
    'use strict';

    let context = null;
    let buffer = null;
    let loadedKey = '';
    let pendingKey = '';
    let pendingLoad = null;
    let loadVersion = 0;
    let previewVersion = 0;
    let lastIndex = -1;
    let lastPlan = '';
    let queueEnd = 0;
    const voices = new Set();

    function audioContext() {
        if (context && context.state !== 'closed') return context;
        const Constructor = window.AudioContext || window.webkitAudioContext;
        if (!Constructor) throw new Error('当前浏览器不支持歌曲分段播放，请使用较新的浏览器。');
        try {
            context = new Constructor();
        } catch (_) {
            throw new Error('暂时无法开启音乐，请关闭其他占用声音的程序后重试。');
        }
        return context;
    }

    // Called before fetching/decoding so a click can unlock audio immediately.
    function tryResume() {
        const current = audioContext();
        if (current.state === 'suspended' || current.state === 'interrupted') {
            try { Promise.resolve(current.resume()).catch(() => {}); } catch (_) {}
        }
        return current;
    }

    async function resume() {
        const current = audioContext();
        if (current.state === 'running') return;
        let timer;
        try {
            await Promise.race([
                current.resume(),
                new Promise((_, reject) => {
                    timer = setTimeout(() => reject(new Error('请先点击播放按钮，允许浏览器播放音乐。')), 3000);
                })
            ]);
            if (current.state !== 'running') throw new Error('请先点击播放按钮，允许浏览器播放音乐。');
        } catch (error) {
            throw new Error(error && error.message === '请先点击播放按钮，允许浏览器播放音乐。'
                ? error.message : '音乐暂时无法播放，请点击播放按钮后重试。');
        } finally {
            clearTimeout(timer);
        }
    }

    function dispose(voice, stopSource) {
        if (!voices.delete(voice)) return;
        voice.source.onended = null;
        if (stopSource) {
            try { voice.source.stop(); } catch (_) {}
        }
        try { voice.source.disconnect(); } catch (_) {}
        try { voice.gain.disconnect(); } catch (_) {}
    }

    function stopVoices(kind) {
        for (const voice of voices) {
            if (!kind || voice.kind === kind) dispose(voice, true);
        }
    }

    function resetQueue() {
        stopVoices('step');
        lastIndex = -1;
        lastPlan = '';
        queueEnd = 0;
    }

    function stopPreview() {
        previewVersion++;
        stopVoices('preview');
    }

    function stop() {
        stopPreview();
        resetQueue();
    }

    function createRestorePoint() {
        const savedBuffer = buffer;
        const savedKey = loadedKey;
        return () => {
            stop();
            loadVersion++;
            pendingKey = '';
            pendingLoad = null;
            buffer = savedBuffer;
            loadedKey = savedKey;
        };
    }

    function songDescriptor(song) {
        if (!song || song.source !== 'upload') {
            throw new Error('请先上传自己的音乐。');
        }
        if (typeof song.data !== 'string' || !/^data:audio\/[a-z0-9.+-]+(?:;[^,]*)?,/i.test(song.data)) {
            throw new Error('上传的音乐格式不正确，请重新选择音频文件。');
        }
        return { key: song.data, url: song.data };
    }

    async function load(song) {
        const descriptor = songDescriptor(song);
        const current = tryResume();
        if (pendingLoad && pendingKey === descriptor.key) return pendingLoad;
        if (buffer && loadedKey === descriptor.key) {
            // A newer selection of the cached song supersedes an in-flight load.
            if (pendingLoad) {
                loadVersion++;
                pendingLoad = null;
                pendingKey = '';
            }
            return { duration: buffer.duration };
        }

        const version = ++loadVersion;
        pendingKey = descriptor.key;
        resetQueue();
        stopVoices('preview');
        const work = (async () => {
            let response;
            try {
                response = await fetch(descriptor.url);
                if (!response.ok) throw new Error('音频读取失败');
            } catch (_) {
                throw new Error('音乐文件未能读取，请重新上传。');
            }
            let decoded;
            try {
                const bytes = await response.arrayBuffer();
                decoded = await current.decodeAudioData(bytes);
            } catch (_) {
                throw new Error('无法解码这首音乐，请换用 MP3、WAV 或浏览器支持的音频文件。');
            }
            if (version !== loadVersion) throw new Error('歌曲已切换，请使用最新选择的音乐。');
            if (!decoded || !Number.isFinite(decoded.duration) || decoded.duration <= 0) {
                throw new Error('这份音频没有可播放的内容，请重新选择。');
            }
            buffer = decoded;
            loadedKey = descriptor.key;
            return { duration: buffer.duration };
        })();
        pendingLoad = work;
        try {
            return await work;
        } finally {
            if (version === loadVersion) {
                pendingKey = '';
                pendingLoad = null;
            }
        }
    }

    function settings(options) {
        if (!buffer || pendingLoad) throw new Error('请先加载所选歌曲，再开始弹奏。');
        const start = Number(options && options.start);
        const bpm = Number(options && options.bpm);
        const beatsPerKey = Number(options && options.beatsPerKey);
        const count = Number(options && options.count);
        if (!Number.isFinite(start) || start < 0) throw new Error('歌曲起点需要是大于或等于 0 的秒数。');
        if (!Number.isFinite(bpm) || bpm < 40 || bpm > 240) throw new Error('节奏 BPM 需要在 40 到 240 之间。');
        if (![1, 2, 4].includes(beatsPerKey)) throw new Error('每次按键请选择 1、2 或 4 拍。');
        if (!Number.isInteger(count) || count < 1 || count > 40) throw new Error('弹奏暗号需要包含 1 到 40 个字母。');
        const stepDuration = 60 / bpm * beatsPerKey;
        const fullDuration = count * stepDuration;
        if (start + fullDuration > buffer.duration + 0.000001) {
            throw new Error(`歌曲剩余长度不足：这段暗号需要 ${fullDuration.toFixed(2)} 秒，请提前起点、提高 BPM 或减少每键拍数。`);
        }
        return { start, bpm, beatsPerKey, count, stepDuration, fullDuration };
    }

    function schedule(kind, when, offset, duration) {
        const current = audioContext();
        const source = current.createBufferSource();
        const gain = current.createGain();
        const voice = { source, gain, kind };
        try {
            source.buffer = buffer;
            source.connect(gain);
            gain.connect(current.destination);
            const fade = Math.min(0.008, duration / 4);
            gain.gain.setValueAtTime(0, when);
            gain.gain.linearRampToValueAtTime(1, when + fade);
            gain.gain.setValueAtTime(1, when + duration - fade);
            gain.gain.linearRampToValueAtTime(0, when + duration);
            voices.add(voice);
            source.onended = () => dispose(voice, false);
            source.start(when, offset, duration);
        } catch (_) {
            voices.add(voice);
            dispose(voice, true);
            throw new Error('这段音乐暂时无法播放，请重新加载歌曲后再试。');
        }
        return source;
    }

    function playStep(index, options) {
        const plan = settings(options);
        if (!Number.isInteger(index) || index < 0 || index >= plan.count) {
            throw new Error('弹奏片段的位置无效，请从暗号开头重新弹奏。');
        }
        const current = tryResume();
        stopPreview();
        const signature = [plan.start, plan.bpm, plan.beatsPerKey, plan.count].join(':');
        if (index !== lastIndex + 1 || signature !== lastPlan) resetQueue();
        const when = Math.max(current.currentTime + 0.03, queueEnd);
        const offset = plan.start + index * plan.stepDuration;
        // Keep the final source playing across the page transition, without restarting the audio.
        const duration = index === plan.count - 1 ? buffer.duration - offset : plan.stepDuration;
        const source = schedule('step', when, offset, duration);
        // The letter opens at the fragment boundary while the same source continues playing.
        queueEnd = when + plan.stepDuration;
        lastIndex = index;
        lastPlan = signature;
        return {
            endsInMs: Math.max(0, (queueEnd - current.currentTime) * 1000),
            source,
            stepDuration: plan.stepDuration
        };
    }

    async function preview(song, options) {
        stop();
        const version = previewVersion;
        const expectedKey = songDescriptor(song).key;
        await load(song);
        if (version !== previewVersion || loadedKey !== expectedKey || pendingLoad) return { cancelled: true };
        await resume();
        if (version !== previewVersion || loadedKey !== expectedKey || pendingLoad) return { cancelled: true };
        const plan = settings(options);
        const duration = Math.min(plan.fullDuration, 12);
        const current = audioContext();
        const when = current.currentTime + 0.03;
        const source = schedule('preview', when, plan.start, duration);
        return {
            duration,
            fullDuration: plan.fullDuration,
            truncated: duration < plan.fullDuration,
            endsInMs: (when + duration - current.currentTime) * 1000,
            source,
            stepDuration: plan.stepDuration
        };
    }

    window.PianoSong = Object.freeze({
        load,
        preview,
        stopPreview,
        playStep,
        stop,
        createRestorePoint,
        resume,
        get duration() { return buffer ? buffer.duration : 0; }
    });
})();
