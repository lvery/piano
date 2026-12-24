/* Keep uploaded songs in this browser; the exported HTML embeds its own audio. */
(function () {
    "use strict";

    const DATABASE = "piano-songs";
    const STORE = "uploads";
    const MAX_DATA_LENGTH = 36 * 1024 * 1024;
    const SAVE_ERROR = "歌曲未能保存到当前浏览器；本次仍可使用，请下载专属页面保留。";
    const LOAD_ERROR = "暂时无法读取本地歌曲，请重新上传音频，或打开含歌曲的专属页面。";

    function validateAudio(data) {
        if (typeof data !== "string" || !data.length) throw new Error("请上传有效的音频文件。");
        if (data.length > MAX_DATA_LENGTH) throw new Error("音频过大，请选择不超过 25 MB 的文件。");
        const prefix = /^data:(?:audio\/[a-z0-9][a-z0-9.+-]*|application\/octet-stream);base64,/i.exec(data);
        if (!prefix) throw new Error("请上传有效的音频文件。");
        const encoded = data.slice(prefix[0].length);
        if (!encoded.length || encoded.length % 4 !== 0 || !/^[A-Za-z0-9+/]+={0,2}$/.test(encoded)) {
            throw new Error("音频内容格式不正确，请重新选择文件。");
        }
    }

    function openDatabase(message) {
        return new Promise((resolve, reject) => {
            let request;
            let settled = false;
            const fail = () => {
                settled = true;
                reject(new Error(message));
            };
            try {
                if (!window.indexedDB) return fail();
                request = window.indexedDB.open(DATABASE, 1);
            } catch (_) {
                fail();
                return;
            }
            request.onupgradeneeded = () => {
                const database = request.result;
                if (!database.objectStoreNames.contains(STORE)) database.createObjectStore(STORE);
            };
            request.onerror = fail;
            request.onblocked = fail;
            request.onsuccess = () => {
                const database = request.result;
                database.onversionchange = () => database.close();
                // A blocked request may finish later after its caller already received an error.
                if (settled) database.close();
                else {
                    settled = true;
                    resolve(database);
                }
            };
        });
    }

    function newID() {
        try {
            if (window.crypto && typeof window.crypto.randomUUID === "function") return window.crypto.randomUUID();
        } catch (_) { /* Local/privacy modes may restrict secure random APIs. */ }
        return Date.now().toString(36) + "-" + Math.random().toString(36).slice(2) +
            "-" + Math.random().toString(36).slice(2);
    }

    async function save(dataURL, name) {
        validateAudio(dataURL);
        const database = await openDatabase(SAVE_ERROR);
        const id = newID();
        return new Promise((resolve, reject) => {
            const fail = () => {
                database.close();
                reject(new Error(SAVE_ERROR));
            };
            try {
                const transaction = database.transaction(STORE, "readwrite");
                transaction.oncomplete = () => {
                    database.close();
                    resolve(id);
                };
                transaction.onerror = fail;
                transaction.onabort = fail;
                transaction.objectStore(STORE).add({
                    name: typeof name === "string" ? name.slice(0, 200) : "自选歌曲",
                    data: dataURL
                }, id);
            } catch (_) {
                fail();
            }
        });
    }

    async function load(id) {
        if (typeof id !== "string" || !id || id.length > 200) {
            throw new Error("本地没有找到这首歌曲，请重新上传音频，或打开含歌曲的专属页面。");
        }
        const database = await openDatabase(LOAD_ERROR);
        return new Promise((resolve, reject) => {
            let record;
            const fail = () => {
                database.close();
                reject(new Error(LOAD_ERROR));
            };
            try {
                const transaction = database.transaction(STORE, "readonly");
                const request = transaction.objectStore(STORE).get(id);
                request.onsuccess = () => { record = request.result; };
                transaction.oncomplete = () => {
                    database.close();
                    if (!record) {
                        reject(new Error("本地没有找到这首歌曲，请重新上传音频，或打开含歌曲的专属页面。"));
                        return;
                    }
                    try {
                        validateAudio(record.data);
                        resolve(record.data);
                    } catch (_) {
                        reject(new Error("本地歌曲内容已损坏，请重新上传音频。"));
                    }
                };
                transaction.onerror = fail;
                transaction.onabort = fail;
            } catch (_) {
                fail();
            }
        });
    }

    window.PianoSongStorage = Object.freeze({ save, load });
})();
