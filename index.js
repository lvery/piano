(() => {
'use strict';

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const KEYBOARD_ROWS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
const KEY_DATA = {
    A: {
        sound: 8,
        colors: ["#cbd58b", "#fda085"],
        message: "我喜欢你，不分日夜，我喜欢你，无关其他，喜欢便是喜欢，多一点不行，少一点也不可以。\n\n还有....,其他的键\n\n那些都是关于你的声音。以及，找一下声音里关于你的线索。"
    },
    B: {
        sound: 2,
        colors: ["#a1c4fd", "#c2e9fb"],
        message: "若逢新雪初霁，满月当空\n下面平铺着皓影，上面流转着亮银，\n\n而你带笑地向我走来，\n\n月色和雪色之间 ，是第三种绝色 ，\n\n与我而言， 日月星辉之中，你是第四种难得。"
    },
    C: {
        sound: 3,
        colors: ["#ff9a9e", "#fad0c4"],
        message: "我总是想些无关紧要的事\n\n比如宇宙的目的，熬夜与猝死的关系\n\n你是否曾爱我"
    },
    D: {
        sound: 4,
        colors: ["#a8edea", "#fed6e3"],
        message: "我想再和你谈谈\n\n那只在你七月的暴雨中\n\n刚刚落下的鸟"
    },
    E: {
        sound: 5,
        colors: ["#d4fc79", "#96e6a1"],
        message: "若是你决定了要来见我\n\n请务必提前一周告诉我\n\n我好将10200个小时前的相见再反复回想"
    },
    F: {
        sound: 6,
        colors: ["#e0c3fc", "#8ec5fc"],
        message: "我爱你\n\n剩余一行\n\n笔给你"
    },
    G: {
        sound: 7,
        colors: ["#f093fb", "#f5576c"],
        message: "我试图用那些漂亮的句子来形容你。但是不行\n\n我字字推敲写出长长一段话，你眉眼一弯熠熠生辉，就让我觉得。不行\n\n这些文字写不出你眼里的星辰，写不出你唇角的春风\n\n无论哪个词，都及不上你半分的惊艳。"
    },
    H: {
        sound: 5,
        colors: ["#43e97b", "#38f9d7"],
        message: "你的双眸有遥远的冬雪，你的微笑有绚烂的夏阳，\n\n你一转身便有花开为你，你一低头便有星辰黯然，\n\n你在我心里，我便拥有全世界。"
    },
    I: {
        sound: 3,
        colors: ["#fa709a", "#fee140"],
        message: "我见过沧海的云，巫峡的雨。 \n我见过一月的雪覆于白山，又渐变于葱茏。 \n我在峨眉的林里云兴霞蔚， 一径之后，雾水成露，沾于衣襟。\n我听过柔橹漂浮，声声入水，又归于沉寂。 \n我看到春风八里十里，衣袖带花。 无论何时忆起， 它们实在是人生可喜， \n\n但都不如我此刻遇到的你。"
    },
    J: {
        sound: 10,
        colors: ["#667eea", "#764ba2"],
        message: "花盛开就是一句，夜漫过就是一篇。\n\n黄昏开始书写，黎明是无数的扉页。\n\n全世界拼成首诗。我爱你当作最后一行。"
    },
    K: {
        sound: 11,
        colors: ["#b8cbb8", "#ee609c"],
        message: "对你的喜欢，大抵是燃烧的星星坠落在海底开成珊瑚，\n\n又或是揉碎的白云环绕着山峦流成大河。\n\n那种梦幻，不真切，却令人迷醉的心动，\n\n就像晚风拥抱月亮，海浪亲吻礁石。"
    },
    L: {
        sound: 8,
        colors: ["#f093fb", "#f5576c"],
        message: "世界上美好的东西不太多,\n\n立秋傍晚从河对岸吹来的风,\n\n和二十来岁笑起来要人命的你。"
    },
    M: {
        sound: 13,
        colors: ["#43e97b", "#38f9d7"],
        message: "“在青山绿水之间，我想牵着你的手，\n\n走过这座桥，桥上是绿叶红花，\n\n桥下是流水人家，桥的那头是青丝，桥的这头是白发。”"
    },
    N: {
        sound: 3,
        colors: ["#4facfe", "#00f2fe"],
        message: "月亮照回湖心\n\n野鹤奔向闲云\n\n我步入你"
    },
    O: {
        sound: 7,
        colors: ["#a6c0fe", "#f68084"],
        message: "我们或者在月光下闲游，\n\n或者在灯光下谈心，\n\n手握着手，心对着心，\n\n就像一对五十岁的情人。"
    },
    P: {
        sound: 16,
        colors: ["#d4fc79", "#96e6a1"],
        message: "草在结它的种子，\n\n风在摇它的叶子，\n\n我们站着不说话，就十分美好。"
    },
    Q: {
        sound: 17,
        colors: ["#e0c3fc", "#8ec5fc"],
        message: "你一眨眼，温驯的小鹿有跳动一下，\n\n柔软的暖风有轻拂一下，遥远的星星有闪烁一下，\n\n我也有心动，却不止一下。"
    },
    R: {
        sound: 18,
        colors: ["#f093fb", "#f5576c"],
        message: "星河璀璨，阳光干净，\n\n在人间所有美好的存在里，\n\n不论是活着或者死去，我总是最爱你。"
    },
    S: {
        sound: 19,
        colors: ["#43e97b", "#38f9d7"],
        message: "我的心是亿万光年恒星爆炸后的残骸，荒烟蔓草，满目疮痍。\n\n你来到这里，携着万千欢喜，覆在贫瘠之地上。枯木逄春，\n从此我的世界里只有为你而绽的名为爱的绝色。"
    },
    T: {
        sound: 20,
        colors: ["#fa709a", "#fee140"],
        message: "写信真是一件温柔的事，细腻的小心思就藏在横竖撇捺之中，\n\n像是一只害羞的小兽躲在情意绵绵的字里行间，被火漆封印起来，\n\n等着解封的那一刻窜出来，跳进启信人眼底的柔波里。"
    },
    U: {
        sound: 5,
        colors: ["#667eea", "#764ba2"],
        message: "我把我整个的灵魂都给你，\n\n连同它的怪癖，耍小脾气，忽明忽暗，\n\n一千八百种坏毛病， 它真讨厌。只有一点好， 爱你"
    },
    V: {
        sound: 22,
        colors: ["#b8cbb8", "#ee609c"],
        message: "我一生都是坚定不移的唯物主义者\n\n唯有你\n\n我希望有来生"
    },
    W: {
        sound: 3,
        colors: ["#f093fb", "#f5576c"],
        message: "这个世纪疯狂,没人性,腐败。\n\n您却一直清醒,温柔,\n\n一尘不染。"
    },
    X: {
        sound: 2,
        colors: ["#43e97b", "#38f9d7"],
        message: "纵然万劫不复，\n\n纵然相思入骨，我也待你眉眼如初，\n\n岁月如故。"
    },
    Y: {
        sound: 25,
        colors: ["#4facfe", "#00f2fe"],
        message: "月遇从云，花遇和风，\n\n今晚上的夜空很美，\n\n我又想你。"
    },
    Z: {
        sound: 26,
        colors: ["#a6c0fe", "#f68084"],
        message: "跟你在一起的时光都很耀眼，\n\n因为天气好，因为天气不好，因为天气刚刚好，\n\n每一天，都很美好。"
    }
};
const SECRET_MELODY = [2, 3, 8, 7, 8, 5, 2, 3, 8, 7, 8, 5, 3, 2, 5, 3];
const NOTE_PALETTES = [
    ['#f1cfda', '#e4d5eb'], ['#f3d9d2', '#ead4df'], ['#e8cedb', '#e8dfee'],
    ['#f3d7e2', '#eadbd4'], ['#e7d1e3', '#f4ddd4'], ['#f2d9db', '#e3d4e8']
];
const AUDIO_TYPES = { mp3: 'audio/mpeg', wav: 'audio/wav', flac: 'audio/flac',
    m4a: 'audio/mp4', aac: 'audio/aac', ogg: 'audio/ogg', webm: 'audio/webm' };
const MAX_AUDIO_SIZE = 25 * 1024 * 1024;
const STORAGE_KEY = 'confession-piano-template-v1';
// 导出文件各自保留自己的修改，不覆盖另一封情书。
const embeddedData = document.getElementById('piano-template-data');
let storageKey = STORAGE_KEY;
if (embeddedData) {
    let fingerprint = 2166136261;
    for (const character of embeddedData.textContent) {
        fingerprint = Math.imul(fingerprint ^ character.charCodeAt(0), 16777619);
    }
    storageKey += `:${location.pathname}:${fingerprint >>> 0}`;
}
const LIMITS = { title: 60, sender: 40, recipient: 40, cover: 12, intro: 200,
    opening: 2000, secret: 40, ending: 4000 };
const DEFAULT_CONFIG = {
    version: 1,
    title: '见到你，便是三行情诗',
    sender: '',
    recipient: '你',
    cover: 'FOR YOU',
    intro: '把心意，\n弹给你听。',
    opening: '听到了吗？\n\n触动琴键的那一声，是我初见你时的心声。\n\n我的世界已开满花，每天都想与你尝试一些未见过的事。你愿意陪我吗？\n\n试着按下 A，听听我想对你说的话。',
    secret: 'ILOVEYOU',
    ending: '我愿意为你，写满整个世界的情诗。\n\n因为喜欢你，也想给你哪怕一点点的浪漫。\n\n愿往后的每一个音符，都有你在身旁。',
    song: { source: 'notes', name: '钢琴旋律', start: 0, bpm: 90, beatsPerKey: 1, assetId: '', data: '' },
    messages: Object.fromEntries(Object.entries(KEY_DATA).map(([letter, key]) => [letter, key.message]))
};

function clone(value) { return JSON.parse(JSON.stringify(value)); }
function validateConfig(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value) || value.version !== 1) {
        throw new Error('这份定制内容格式不正确。');
    }
    const result = clone(DEFAULT_CONFIG);
    for (const [key, limit] of Object.entries(LIMITS)) {
        if (typeof value[key] !== 'string' || value[key].length > limit) {
            throw new Error('定制内容缺少字段或超出字数限制。');
        }
        result[key] = value[key].replace(/\r\n?/g, '\n');
    }
    for (const key of ['title', 'recipient', 'cover', 'intro', 'opening']) {
        if (!result[key].trim()) throw new Error('请填写标题、称呼、封面、开场和引导文字。');
    }
    result.secret = result.secret.trim().toUpperCase();
    if (!/^[A-Z]*$/.test(result.secret)) throw new Error('彩蛋暗号只能使用 A–Z 字母，留空即可关闭。');
    if (result.secret && !result.ending.trim()) throw new Error('开启彩蛋时，请填写最后想说的话。');
    if (!value.messages || typeof value.messages !== 'object' || Array.isArray(value.messages)) {
        throw new Error('字母情话格式不正确。');
    }
    for (const letter of LETTERS) {
        if (typeof value.messages[letter] !== 'string' || value.messages[letter].length > 2000 || !value.messages[letter].trim()) {
            throw new Error(`${letter} 的表白文字不能为空，且最多为 2000 字。`);
        }
        result.messages[letter] = value.messages[letter].replace(/\r\n?/g, '\n');
    }
    if (value.song !== undefined) {
        // Older letters used a separate built-in song; keep their words and use the default piano.
        const song = value.song?.source === 'builtin' ? DEFAULT_CONFIG.song : value.song;
        if (!song || !['notes', 'upload'].includes(song.source)
            || typeof song.name !== 'string' || song.name.length > 160
            || !Number.isFinite(song.start) || song.start < 0
            || !Number.isInteger(song.bpm) || song.bpm < 40 || song.bpm > 240
            || ![1, 2, 4].includes(song.beatsPerKey)) throw new Error('歌曲或节奏设置不正确。');
        const assetId = typeof song.assetId === 'string' && song.assetId.length < 160 ? song.assetId : '';
        const data = typeof song.data === 'string' ? song.data : '';
        if (data.length > 36 * 1024 * 1024 || (data && !/^data:(?:audio\/[\w.+-]+|application\/octet-stream);base64,[A-Za-z0-9+/=]+$/.test(data))) {
            throw new Error('上传的音频数据不正确，或文件过大。');
        }
        if (song.source === 'upload' && !assetId && !data) throw new Error('请先上传一首歌曲。');
        result.song = { source: song.source, name: song.name, start: song.start, bpm: song.bpm, beatsPerKey: song.beatsPerKey, assetId, data };
    }
    return result;
}

let startupMessage = '';
function loadConfig() {
    const shared = location.hash.startsWith('#confession=');
    const embedded = document.getElementById('piano-template-data');
    try {
        if (shared) {
            const encoded = location.hash.slice('#confession='.length);
            if (encoded.length > 500000) throw new Error('链接内容过长');
            const binary = atob(encoded.replace(/-/g, '+').replace(/_/g, '/'));
            return validateConfig(JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(
                Uint8Array.from(binary, character => character.charCodeAt(0)))));
        }
        if (embedded) {
            let saved;
            try { saved = localStorage.getItem(storageKey); } catch (error) { /* 仍能读取嵌入内容。 */ }
            if (saved) {
                try { return validateConfig(JSON.parse(saved)); } catch (error) { /* 本地损坏时回到文件本身。 */ }
            }
            return validateConfig(JSON.parse(embedded.textContent));
        }
        const saved = localStorage.getItem(storageKey);
        if (saved) return validateConfig(JSON.parse(saved));
    } catch (error) {
        startupMessage = shared || embedded
            ? '这份表白内容无法读取，已恢复默认内容。'
            : '本地定制暂时无法读取，已恢复默认内容；仍可继续编辑。';
    }
    return clone(DEFAULT_CONFIG);
}

let config = loadConfig();
let isPlaying = false;
let lastLetter = '';
let inputSequence = '';
let endingStarted = false;
let revealTimer;
let typingTimer;
let typingDelay;
let typingObserver;
let typingScrollFrame;
let endingPending = false;
let songEndingTimer;
let heartTransition = null;
let starting = false;
let startGeneration = 0;
let songFileBusy = false;
const songCache = new Map();
const activeSounds = new Set();
const keyButtons = new Map();
let activeKeyButton = null;
const editor = document.getElementById('message-editor');
const form = document.getElementById('message-form');
const letterSelect = document.getElementById('message-letter');
const messageText = document.getElementById('message-text');
let draft;
let editingLetter = 'A';
let draftUpload = null;
let songUiGeneration = 0;
let saving = false;
let restorePlayback = null;
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const visualAnimations = new Map();
const paletteLayer = document.querySelector('.ambient-palette');
const motifLayer = document.getElementById('letter-motifs');
const LETTER_MOTIFS = [
    { ink: '#b45f84', accent: '#d49760', orbit: '#876db3', kind: 'ring' },
    { ink: '#bd6875', accent: '#d8a05a', orbit: '#9172aa', kind: 'double' },
    { ink: '#ad6490', accent: '#cf8e6a', orbit: '#7886c1', kind: 'compass' },
    { ink: '#c06a7e', accent: '#d39a55', orbit: '#708ead', kind: 'crown' },
    { ink: '#9c6ca4', accent: '#d08e74', orbit: '#7d90b6', kind: 'cross' },
    { ink: '#b45c8a', accent: '#c98b5c', orbit: '#7090a7', kind: 'comet' }
];
const MOTIF_STAR_PATH = 'M50 14 58.7 38 84.2 38.9 63.5 54.6 71.2 79.1 50 64.8 28.8 79.1 36.5 54.6 15.8 38.9 41.3 38Z';
const MOTIF_SPARK_PATH = 'M50 42 52 48 58 50 52 52 50 58 48 52 42 50 48 48Z';
const MOTIF_PALETTE = [[50, 14, 1.35], [84.2, 38.9, 1.25], [71.2, 79.1, 1.25], [28.8, 79.1, 1.25], [15.8, 38.9, 1.25]];
let paletteLetter = '';

function animatePart(element, frames, options) {
    visualAnimations.get(element)?.cancel();
    if (motionPreference.matches || !element.animate) return;
    const animation = element.animate(frames, options);
    visualAnimations.set(element, animation);
    const release = () => {
        if (visualAnimations.get(element) === animation) visualAnimations.delete(element);
    };
    animation.onfinish = release;
    animation.oncancel = release;
}
function clearLetterMotifs() {
    motifLayer?.replaceChildren();
}
function retireMotif(node) {
    if (node.dataset.leaving) return;
    node.dataset.leaving = '1';
    const opacity = getComputedStyle(node).opacity;
    node.style.opacity = opacity;
    node.classList.remove('is-drawing');
    const fade = node.animate([{ opacity }, { opacity: 0 }], { duration: 380, easing: 'ease-out', fill: 'forwards' });
    fade.onfinish = () => node.remove();
    fade.oncancel = () => node.remove();
}
function addMotifNode(parent, tag, attributes = {}, className = '', draw = false) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
    if (className) node.setAttribute('class', className);
    if (draw) node.setAttribute('pathLength', '1');
    parent.append(node);
    return node;
}
function addMotifStar(parent, transform = '', className = 'motif-outline') {
    return addMotifNode(parent, 'path', { d: MOTIF_STAR_PATH, ...(transform ? { transform } : {}) }, className, true);
}
function addMotifRing(parent) {
    addMotifNode(parent, 'circle', { cx: 50, cy: 50, r: 44 }, 'motif-orbit', true);
    addMotifNode(parent, 'circle', { cx: 50, cy: 50, r: 47.5 }, 'motif-dashed');
}
function addMotifDots(parent, points, className) {
    for (const [cx, cy, r = 1.15] of points) addMotifNode(parent, 'circle', { cx, cy, r }, className);
}
function buildLetterMotif(svg, motif) {
    if (motif.kind === 'ring') {
        addMotifRing(svg);
        addMotifStar(svg);
        addMotifStar(svg, 'translate(50 50) scale(.48) translate(-50 -50)', 'motif-accent');
        addMotifNode(svg, 'path', { d: MOTIF_SPARK_PATH }, 'motif-core');
        addMotifNode(svg, 'path', { d: 'M50 2v5M50 93v5M2 50h5M93 50h5' }, 'motif-tick', true);
        addMotifDots(svg, MOTIF_PALETTE, 'motif-dot');
        addMotifDots(svg, [[50, 6], [94, 50], [50, 94], [6, 50]], 'motif-dot-accent');
    } else if (motif.kind === 'double') {
        addMotifNode(svg, 'circle', { cx: 43, cy: 50, r: 37 }, 'motif-orbit', true);
        addMotifNode(svg, 'circle', { cx: 57, cy: 50, r: 37 }, 'motif-orbit', true);
        addMotifNode(svg, 'circle', { cx: 50, cy: 50, r: 47 }, 'motif-dashed');
        const group = addMotifNode(svg, 'g', { transform: 'rotate(14 50 50)' });
        addMotifNode(group, 'path', { d: 'M50 20 56.7 39.9 77.7 40.6 60.7 53.3 67 73.4 50 61.8 33 73.4 39.3 53.3 22.3 40.6 43.3 39.9Z' }, 'motif-outline', true);
        addMotifNode(group, 'path', { d: 'M50 30 61.5 65.5 32 43.5 68 43.5 38.5 65.5Z' }, 'motif-accent', true);
        addMotifDots(group, [[50, 20, 1.4], [77.7, 40.6, 1.2], [67, 73.4, 1.2], [33, 73.4, 1.2], [22.3, 40.6, 1.2]], 'motif-dot');
        addMotifNode(svg, 'path', { d: MOTIF_SPARK_PATH }, 'motif-core');
    } else if (motif.kind === 'compass') {
        addMotifRing(svg);
        addMotifStar(svg);
        addMotifNode(svg, 'path', { d: 'M50 24 65.3 70.9 25.3 41.9 74.7 41.9 34.7 70.9Z' }, 'motif-accent', true);
        addMotifNode(svg, 'path', { d: MOTIF_SPARK_PATH }, 'motif-core');
        addMotifNode(svg, 'path', { d: 'M50 2v5M50 93v5M2 50h5M93 50h5' }, 'motif-tick', true);
        addMotifDots(svg, MOTIF_PALETTE, 'motif-dot');
        addMotifDots(svg, [[50, 6], [94, 50], [50, 94], [6, 50]], 'motif-dot-accent');
    } else if (motif.kind === 'crown') {
        addMotifNode(svg, 'circle', { cx: 50, cy: 50, r: 46 }, 'motif-dashed');
        addMotifNode(svg, 'path', { d: 'M50 16 58.1 37.7 81.3 38.6 62.3 53.1 69.5 75.1 50 62 30.5 75.1 37.7 53.1 18.7 38.6 41.9 37.7Z' }, 'motif-outline', true);
        addMotifNode(svg, 'circle', { cx: 50, cy: 50, r: 18 }, 'motif-accent', true);
        for (const [cx, cy] of [[50, 14], [83.8, 38.7], [70.9, 78.5], [29.1, 78.5], [16.2, 38.7]]) {
            addMotifNode(svg, 'circle', { cx, cy, r: 3.1 }, 'motif-line', true);
        }
        addMotifNode(svg, 'path', { d: 'M50 41.5 52.8 47.2 59 48 54.5 52.3 55.7 58.5 50 55.4 44.3 58.5 45.5 52.3 41 48 47.2 47.2Z' }, 'motif-core');
        addMotifDots(svg, [[50, 31], [68, 49], [61, 69], [39, 69], [32, 49]], 'motif-dot-accent');
    } else if (motif.kind === 'cross') {
        addMotifRing(svg);
        addMotifNode(svg, 'path', { d: 'M50 12 70.8 76.3 16.2 36 83.8 36 29.2 76.3Z' }, 'motif-accent', true);
        const group = addMotifNode(svg, 'g', { transform: 'rotate(-16 50 50)' });
        addMotifNode(group, 'path', { d: 'M50 27 55.4 42.5 71.8 43 58.6 53.1 63.3 68.9 50 59.7 36.7 68.9 41.4 53.1 28.2 43 44.6 42.5Z' }, 'motif-outline', true);
        addMotifNode(svg, 'path', { d: 'M50 43 52 48 57 50 52 52 50 57 48 52 43 50 48 48Z' }, 'motif-core');
        addMotifDots(svg, [[50, 12, 1.45], [83.8, 36, 1.35], [70.8, 76.3, 1.35], [29.2, 76.3, 1.35], [16.2, 36, 1.35]], 'motif-dot');
    } else {
        addMotifRing(svg);
        addMotifNode(svg, 'path', { d: 'M8 25C19 10 31 8 42 17' }, 'motif-line', true);
        addMotifNode(svg, 'path', { d: 'M50 15 58.4 38.2 83.2 39 62.8 54.4 70.4 78 50 64.2 29.6 78 37.2 54.4 16.8 39 41.6 38.2Z' }, 'motif-outline', true);
        addMotifNode(svg, 'path', { d: 'M50 31 61.9 68.2 31 44.9 69 44.9 38.1 68.2Z' }, 'motif-accent', true);
        const small = addMotifNode(svg, 'g', { transform: 'translate(8 14) scale(.27) rotate(14 50 50)' });
        addMotifStar(small);
        addMotifNode(svg, 'path', { d: MOTIF_SPARK_PATH }, 'motif-core');
        addMotifDots(svg, [[50, 15, 1.3], [83.2, 39, 1.2], [70.4, 78, 1.2], [29.6, 78, 1.2], [16.8, 39, 1.2]], 'motif-dot');
        addMotifDots(svg, [[20, 12], [50, 6]], 'motif-dot-accent');
    }
}
function motifPlacement() {
    const narrow = window.innerWidth <= 600;
    const between = (min, max) => min + Math.random() * (max - min);
    const size = narrow
        ? `min(${between(38, 48).toFixed(1)}vw, ${Math.round(between(250, 360))}px)`
        : `min(${between(32, 44).toFixed(1)}vw, ${Math.round(between(390, 520))}px)`;
    return {
        x: `${between(narrow ? 24 : 10, narrow ? 76 : 90).toFixed(2)}%`,
        y: `${between(narrow ? 18 : 14, narrow ? 80 : 86).toFixed(2)}%`,
        size,
        turn: `${between(-24, 24).toFixed(1)}deg`
    };
}
function showLetterMotif(letter) {
    if (motionPreference.matches) return;
    for (const node of [...motifLayer.children].filter(node => !node.dataset.leaving).slice(0, -1)) retireMotif(node);
    const motif = LETTER_MOTIFS[(letter.charCodeAt(0) - 65) % LETTER_MOTIFS.length];
    const spot = motifPlacement();
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('class', 'letter-motif');
    svg.style.setProperty('--motif-x', spot.x);
    svg.style.setProperty('--motif-y', spot.y);
    svg.style.setProperty('--motif-size', spot.size);
    svg.style.setProperty('--motif-turn', spot.turn);
    svg.style.setProperty('--motif-ink', motif.ink);
    svg.style.setProperty('--motif-accent', motif.accent);
    svg.style.setProperty('--motif-orbit', motif.orbit);
    buildLetterMotif(svg, motif);
    svg.addEventListener('animationend', event => {
        if (event.target === svg) svg.remove();
    });
    motifLayer.append(svg);
    requestAnimationFrame(() => svg.classList.add('is-drawing'));
}
function clearVisualMotion() {
    clearLetterMotifs();
    for (const animation of visualAnimations.values()) animation.cancel();
    visualAnimations.clear();
}
function stopEndingTyping() {
    clearTimeout(typingDelay);
    clearInterval(typingTimer);
    cancelAnimationFrame(typingScrollFrame);
    typingObserver?.disconnect();
    typingObserver = null;
}
function changePalette(letter) {
    if (paletteLetter === letter) return;
    paletteLetter = letter;
    const [from, to] = NOTE_PALETTES[(letter.charCodeAt(0) - 65) % NOTE_PALETTES.length];
    paletteLayer.style.setProperty('--note-from', from);
    paletteLayer.style.setProperty('--note-to', to);
    paletteLayer.style.opacity = 1;
}
function animateMessage() {
    const boxl = document.getElementById('boxl');
    if (boxl.classList.contains('is-letter')) {
        animatePart(boxl, [
            { opacity: .4, transform: 'translateY(.055em) scale(.88)', easing: 'cubic-bezier(.22, .75, .3, 1)' },
            { opacity: 1, transform: 'translateY(-.008em) scale(1.025)', offset: .58, easing: 'ease-in-out' },
            { opacity: 1, transform: 'translateY(0) scale(1)' }
        ], { duration: 360 });
    } else {
        animatePart(boxl, [
            { opacity: .65, transform: 'translateY(6px)' },
            { opacity: 1, transform: 'translateY(0)' }
        ], { duration: 380, easing: 'cubic-bezier(.22, 1, .36, 1)' });
    }
    animatePart(document.getElementById('boxr'), [
        { opacity: .65, transform: 'translateY(6px)' },
        { opacity: 1, transform: 'translateY(0)' }
    ], { duration: 380, easing: 'cubic-bezier(.22, 1, .36, 1)' });
}
function animateNote(letter) {
    if (motionPreference.matches) return;
    const button = keyButtons.get(letter);
    if (button.getBoundingClientRect().width) {
        animatePart(button, [
            { transform: 'translateY(1px)' },
            { transform: 'translateY(0)' }
        ], { duration: 180, easing: 'ease-out' });
    }
}
motionPreference.addEventListener('change', () => {
    if (!motionPreference.matches) return;
    clearVisualMotion();
    if (heartTransition?.leaving) cancelHeartTransition();
    else if (heartTransition) finishHeartTransition();
    if (endingStarted) {
        stopEndingTyping();
        document.getElementById('ending-message').textContent = config.ending;
    }
});

function setActiveKey(letter) {
    activeKeyButton?.classList.remove('is-active');
    activeKeyButton = keyButtons.get(letter);
    activeKeyButton?.classList.add('is-active');
}

function status(message) {
    document.getElementById('customization-status').textContent = message;
}
function feedback(message) {
    document.getElementById('message-feedback').textContent = message;
}
function assetURL(path) { return window.PIANO_ASSETS?.[path] || path; }
function playSound(path, loop = false) {
    const audio = new Audio(assetURL(path));
    audio.loop = loop;
    activeSounds.add(audio);
    const release = () => activeSounds.delete(audio);
    audio.addEventListener('ended', release, { once: true });
    audio.addEventListener('error', () => {
        release();
        status('音乐未能加载，请确认页面的音乐文件完整。');
    }, { once: true });
    audio.play().catch(error => {
        const wasPlaying = activeSounds.has(audio);
        release();
        if (wasPlaying && error.name !== 'AbortError') status('请点击页面上的字母，再试着播放音乐。');
    });
    return audio;
}
function stopSounds(except = null) {
    for (const audio of activeSounds) {
        if (audio === except) continue;
        audio.pause();
        audio.currentTime = 0;
        activeSounds.delete(audio);
    }
}
function isSongMode(song = config.song) { return song.source === 'upload'; }
function songParams(song = config.song, secret = config.secret) {
    return { start: song.start, bpm: song.bpm, beatsPerKey: song.beatsPerKey, count: secret.length };
}
async function resolveSong(song) {
    if (song.source !== 'upload' || song.data) return song;
    let data = songCache.get(song.assetId);
    if (!data) {
        data = await window.PianoSongStorage.load(song.assetId);
        songCache.set(song.assetId, data);
    }
    return { ...song, data };
}
async function loadSong(song) {
    if (!isSongMode(song)) return;
    return window.PianoSong.load(await resolveSong(song));
}
function stopSong() {
    clearTimeout(songEndingTimer);
    cancelHeartTransition();
    endingPending = false;
    if (!endingStarted) document.getElementById('piano-keys').inert = false;
    window.PianoSong?.stop();
}
function updatePianoHint() {
    const hint = document.getElementById('piano-hint');
    const copy = hint.querySelector('.hint-copy');
    copy.textContent = config.secret ? `依次弹奏 ${config.secret}，开启最后的告白。` : '按 A–Z 或轻触字母，听见想对你说的话。';
    const heart = document.getElementById('heart-progress');
    heart.style.setProperty('--heart-progress', config.secret ? inputSequence.length / config.secret.length : 0);
    heart.setAttribute('aria-label', config.secret
        ? `心动进度：已弹奏 ${inputSequence.length} 个，共 ${config.secret.length} 个字母`
        : '每个音符，都是一次心动');
}
function animateHeartbeat(progress) {
    animatePart(document.getElementById('heart-progress-icon'), [
        { transform: 'scale(1)' },
        { transform: `scale(${progress ? 1.2 : 1.08})`, offset: .18 },
        { transform: 'scale(.96)', offset: .38 },
        { transform: `scale(${progress ? 1.1 : 1.04})`, offset: .58 },
        { transform: 'scale(1)' }
    ], { duration: 480, easing: 'ease-out' });
}
function cancelHeartTransition() {
    clearTimeout(heartTransition?.timer);
    heartTransition = null;
    const overlay = document.getElementById('heart-transition');
    overlay.hidden = true;
    overlay.classList.remove('is-leaving');
    document.body.classList.remove('is-heart-revealing');
}
function finishHeartTransition() {
    if (!heartTransition || heartTransition.leaving) return;
    clearTimeout(heartTransition.timer);
    heartTransition.leaving = true;
    showEnding(heartTransition.sound, true);
    if (motionPreference.matches) { cancelHeartTransition(); return; }
    document.getElementById('heart-transition').classList.add('is-leaving');
    heartTransition.timer = setTimeout(cancelHeartTransition, 280);
}
function revealEnding(lastSound) {
    if (endingStarted || heartTransition) return;
    if (motionPreference.matches) { showEnding(lastSound); return; }
    const origin = document.getElementById('heart-progress').getBoundingClientRect();
    const size = Math.min(210, Math.max(160, innerWidth * .22));
    endingPending = true;
    clearTimeout(revealTimer);
    clearVisualMotion();
    stopSounds(lastSound);
    document.getElementById('piano-keys').inert = true;
    document.getElementById('heart-transition').hidden = false;
    document.body.classList.add('is-heart-revealing');
    animatePart(document.querySelector('.heart-reveal-art'), [
        { transform: `translate(${origin.x + origin.width / 2 - innerWidth / 2}px, ${origin.y + origin.height / 2 - innerHeight / 2}px) scale(${origin.width / size})` },
        { transform: 'translate(0, 0) scale(1)' }
    ], { duration: 260, easing: 'cubic-bezier(.22, 1, .36, 1)' });
    heartTransition = { sound: lastSound, leaving: false, timer: setTimeout(finishHeartTransition, 900) };
}
function advanceSecret(letter) {
    if (!config.secret) return 0;
    // 保留能作为暗号开头的最长后缀，支持重复字母和输错后重新开始。
    let prefix = inputSequence + letter;
    while (!config.secret.startsWith(prefix)) prefix = prefix.slice(1);
    inputSequence = prefix;
    return prefix.length;
}
function showMessage(letter) {
    const boxr = document.getElementById('boxr');
    document.getElementById('boxl').textContent = letter;
    document.getElementById('boxl').classList.add('is-letter');
    boxr.textContent = config.messages[letter];
    boxr.scrollTop = 0;
    changePalette(letter);
}
function applyConfig(resetEnding = false) {
    document.title = config.title;
    document.getElementById('chunfeng').textContent = config.intro;
    document.getElementById('chunfeng').classList.toggle('is-long', config.intro.split('\n').some(line =>
        Array.from(line).reduce((width, character) => width + (/[^\x00-\x7f]/.test(character) ? 1 : .55), 0) > 7));
    document.getElementById('boxup').textContent = config.sender.trim()
        ? `${config.sender} 想对 ${config.recipient} 说`
        : `写给 ${config.recipient} 的钢琴情书`;
    if (resetEnding) {
        clearVisualMotion();
        document.body.classList.remove('is-ending');
        document.getElementById('piano-keys').inert = false;
        stopEndingTyping();
        stopSounds();
        stopSong();
        inputSequence = '';
        endingStarted = false;
        document.getElementById('box1').style.opacity = 0;
        document.getElementById('box1').hidden = true;
        document.getElementById('bac').style.opacity = 1;
        document.getElementById('box').style.opacity = isPlaying ? 1 : 0;
        document.getElementById('boxup').style.opacity = isPlaying ? 1 : 0;
    }
    if (lastLetter) showMessage(lastLetter);
    else {
        document.getElementById('boxl').textContent = config.cover;
        document.getElementById('boxl').classList.remove('is-letter');
        document.getElementById('boxr').textContent = config.opening;
    }
    updatePianoHint();
}

async function startPiano() {
    if (isPlaying || starting) return;
    starting = true;
    const generation = ++startGeneration;
    const playButton = document.getElementById('fronclick');
    playButton.disabled = true;
    playButton.setAttribute('aria-busy', 'true');
    try {
        if (isSongMode() && config.secret) {
            const currentConfig = config;
            status('正在准备歌曲片段…');
            // 在这次点击内先开启音频，再异步读取已保存的歌曲。
            await Promise.all([window.PianoSong.resume(), loadSong(config.song)]);
            if (config !== currentConfig || editor.open || generation !== startGeneration) return;
            status('歌曲已就绪，按暗号顺序弹奏吧。');
        }
    isPlaying = true;
    stopSounds();
    window.scrollTo(0, 0);
    document.body.classList.add('is-playing');
    if (!isSongMode()) playSound('./video/55.mp3');
    document.getElementById('yinyan').style.opacity = 0;
    document.getElementById('yinyan').style.pointerEvents = 'none';
    document.getElementById('yinyan').inert = true;
    document.getElementById('fronclick').disabled = true;
    document.getElementById('piano-keys').hidden = false;
    document.getElementById('piano-hint').hidden = false;
    clearTimeout(revealTimer);
    revealTimer = setTimeout(() => {
        if (!endingStarted) {
            document.getElementById('box').style.opacity = 1;
            document.getElementById('boxup').style.opacity = 1;
            animateMessage();
        }
    }, motionPreference.matches ? 0 : 320);
    } catch (error) {
        if (generation === startGeneration) status(error.message || '歌曲未能加载，请重新选择音频。');
    }
    finally {
        if (generation === startGeneration) {
            starting = false;
            playButton.removeAttribute('aria-busy');
            if (!isPlaying) playButton.disabled = false;
        }
    }
}

function showEnding(lastSound, fromHeart = false) {
    endingStarted = true;
    clearVisualMotion();
    document.body.classList.add('is-ending');
    document.getElementById('piano-keys').inert = true;
    // 让完成暗号的最后一个音符自然结束，不在打开告白时截掉尾音。
    stopSounds(lastSound);
    clearTimeout(revealTimer);
    stopEndingTyping();
    document.getElementById('box').style.opacity = 0;
    document.getElementById('boxup').style.opacity = 0;
    const screen = document.getElementById('box1');
    const message = document.getElementById('ending-message');
    screen.hidden = false;
    screen.style.zIndex = 7;
    screen.style.opacity = 1;
    message.textContent = '';
    if (!fromHeart) animatePart(screen, [{ opacity: 0 }, { opacity: 1 }], { duration: 550, easing: 'ease-out' });
    endingPending = false;
    if (!isSongMode()) playSound('./video/snjxh.mp3', true);
    const characters = Array.from(config.ending);
    let index = 0;
    if (motionPreference.matches) {
        message.textContent = config.ending;
        status('悄悄话已送达。');
        return;
    }
    const text = document.createTextNode('');
    message.append(text);
    // Scroll after layout, only when wrapping changes the letter's height.
    typingObserver = new ResizeObserver(() => { screen.scrollTop = screen.scrollHeight; });
    typingObserver.observe(message);
    typingDelay = setTimeout(() => {
        typingTimer = setInterval(() => {
            text.appendData(characters[index++]);
            if (index >= characters.length) {
                clearInterval(typingTimer);
                typingScrollFrame = requestAnimationFrame(() => {
                    screen.scrollTop = screen.scrollHeight;
                    typingObserver?.disconnect();
                    typingObserver = null;
                });
            }
        }, 70);
    }, fromHeart ? 180 : 800);
    status('悄悄话已送达。');
}

function playLetter(letter) {
    if (!isPlaying || editor.open || endingStarted || endingPending || !LETTERS.includes(letter) || letter.length !== 1) return;
    const note = KEY_DATA[letter];
    const progress = advanceSecret(letter);
    let sound;
    let endingAt = 0;
    if (isSongMode() && config.secret) {
        try {
            if (progress) {
                const queued = window.PianoSong.playStep(progress - 1, songParams());
                endingAt = performance.now() + queued.endsInMs;
            } else {
                window.PianoSong.stop();
                sound = playSound(`./video/${note.sound}.mp3`);
                status(`暗号没对上，请重新从 ${config.secret[0]} 开始。`);
            }
        } catch (error) {
            inputSequence = '';
            updatePianoHint();
            status(error.message);
            return;
        }
    } else {
        const soundNumber = progress ? SECRET_MELODY[(progress - 1) % SECRET_MELODY.length] : note.sound;
        sound = playSound(`./video/${soundNumber}.mp3`);
    }
    updatePianoHint();
    animateHeartbeat(progress);
    lastLetter = letter;
    setActiveKey(letter);
    const box = document.getElementById('box');
    clearTimeout(revealTimer);
    showMessage(letter);
    box.style.opacity = 1;
    document.getElementById('boxup').style.opacity = 1;
    animateMessage();
    animateNote(letter);
    showLetterMotif(letter);
    if (config.secret && inputSequence === config.secret) {
        if (isSongMode()) {
            endingPending = true;
            status('暗号正确。听完这段旋律，就能看到隐藏告白。');
            songEndingTimer = setTimeout(() => revealEnding(), Math.max(0, endingAt - performance.now()));
        } else revealEnding(sound);
    }
}

document.addEventListener('keyup', event => {
    if (event.isComposing || event.keyCode === 229 || event.ctrlKey || event.metaKey || event.altKey || editor.open) return;
    if (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable]')) return;
    if (/^[a-z]$/i.test(event.key)) playLetter(event.key.toUpperCase());
});

for (const letter of LETTERS) {
    const option = document.createElement('option');
    option.value = letter;
    option.textContent = letter;
    letterSelect.append(option);
}
for (const letters of KEYBOARD_ROWS) {
    const row = document.createElement('div');
    row.className = 'keyboard-row';
    for (const letter of letters) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = letter;
        button.dataset.letter = letter;
        button.setAttribute('aria-label', `弹奏 ${letter}`);
        button.addEventListener('click', () => playLetter(letter));
        keyButtons.set(letter, button);
        row.append(button);
    }
    document.getElementById('piano-keys').append(row);
}
function updateCount() {
    document.getElementById('message-count').textContent = `${messageText.value.length} / 2000`;
}
function storeCurrentDraft() {
    draft.messages[editingLetter] = messageText.value;
}
function populateEditor() {
    for (const key of Object.keys(LIMITS)) document.getElementById(`template-${key}`).value = draft[key];
    editingLetter = 'A';
    letterSelect.value = editingLetter;
    messageText.value = draft.messages[editingLetter];
    updateCount();
    feedback('');
    draftUpload = draft.song.source === 'upload' ? clone(draft.song) : null;
    document.getElementById('song-source').value = draft.song.source;
    document.getElementById('song-start').value = draft.song.start;
    document.getElementById('song-bpm').value = draft.song.bpm;
    document.getElementById('song-beats').value = draft.song.beatsPerKey;
    document.getElementById('song-file').value = '';
    syncSongFields();
}
function openEditor() {
    if (editor.open) return;
    cancelPendingStart();
    restorePlayback?.();
    restorePlayback = window.PianoSong.createRestorePoint();
    stopSounds();
    stopSong();
    draft = clone(config);
    populateEditor();
    editor.showModal();
    const secretField = document.getElementById('template-secret');
    secretField.closest('details').open = true;
    secretField.focus();
}
function songFeedback(message) { document.getElementById('song-feedback').textContent = message; }
function readSongSettings() {
    const source = document.getElementById('song-source').value;
    if (source === 'notes') return clone(DEFAULT_CONFIG.song);
    const song = { ...DEFAULT_CONFIG.song, ...draftUpload, source: 'upload' };
    song.start = Number(document.getElementById('song-start').value);
    song.bpm = Number(document.getElementById('song-bpm').value);
    song.beatsPerKey = Number(document.getElementById('song-beats').value);
    return song;
}
function updateSongDuration(duration) {
    const song = readSongSettings();
    const count = document.getElementById('template-secret').value.trim().length;
    const span = count * 60 / song.bpm * song.beatsPerKey;
    document.getElementById('song-duration').textContent = Number.isFinite(span)
        ? `${count} 个字母 · 每字母 ${(60 / song.bpm * song.beatsPerKey).toFixed(2)} 秒 · 片段 ${song.start.toFixed(1)}～${(song.start + span).toFixed(1)} 秒`
            + (Number.isFinite(duration) ? `（歌曲共 ${duration.toFixed(1)} 秒）` : '')
        : '请设置暗号和歌曲节奏。';
}
async function syncSongFields() {
    const generation = ++songUiGeneration;
    const source = document.getElementById('song-source').value;
    document.getElementById('song-file-fields').hidden = source !== 'upload';
    document.getElementById('song-timing').hidden = source === 'notes';
    for (const field of document.querySelectorAll('#song-timing input, #song-timing select')) field.disabled = source === 'notes';
    document.getElementById('notes-help').hidden = source !== 'notes';
    document.getElementById('song-file-name').textContent = source === 'upload'
        ? (draftUpload?.name || '尚未上传歌曲，支持浏览器能播放的音频，最大 25 MB。') : '';
    window.PianoSong.stop();
    songFeedback('');
    updateSongDuration();
    if (source !== 'upload' || !draftUpload) return;
    songFeedback('正在读取歌曲…');
    try {
        const metadata = await loadSong(readSongSettings());
        if (generation !== songUiGeneration || !editor.open) return;
        updateSongDuration(metadata.duration);
        songFeedback('歌曲已就绪，可调整起点和节奏后试听。');
    } catch (error) {
        if (generation === songUiGeneration && editor.open) songFeedback(error.message);
    }
}
document.getElementById('song-source').addEventListener('change', syncSongFields);
document.getElementById('song-file').addEventListener('change', async event => {
    const file = event.target.files[0];
    if (!file) return;
    if (file.size > MAX_AUDIO_SIZE) { songFeedback('歌曲文件最大支持 25 MB，请先截取需要的部分再上传。'); return; }
    const extension = file.name.split('.').pop().toLowerCase();
    const audioType = file.type.startsWith('audio/') ? file.type : AUDIO_TYPES[extension];
    if (!audioType) {
        songFeedback('请选择音频文件，例如 MP3、WAV 或 M4A。'); return;
    }
    songFileBusy = true;
    songFeedback('正在读取音频文件…');
    const editingDraft = draft;
    try {
        const data = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = () => reject(new Error('音频读取失败，请重新选择。'));
            const blob = file.type === audioType ? file : new Blob([file], { type: audioType });
            reader.readAsDataURL(blob);
        });
        if (!editor.open || draft !== editingDraft) return;
        draftUpload = { ...DEFAULT_CONFIG.song, source: 'upload', name: file.name.slice(0, 160), data };
        await syncSongFields();
    } catch (error) { songFeedback(error.message); }
    finally { songFileBusy = false; }
});
for (const id of ['song-start', 'song-bpm', 'song-beats', 'template-secret']) {
    document.getElementById(id).addEventListener('input', () => {
        window.PianoSong.stopPreview();
        updateSongDuration();
    });
}
document.getElementById('song-preview').addEventListener('click', async () => {
    try {
        const song = readSongSettings();
        const secret = document.getElementById('template-secret').value.trim();
        if (!secret || !/^[A-Za-z]+$/.test(secret)) throw new Error('请先设置一串英文字母作为暗号。');
        if (song.source === 'upload' && !draftUpload) throw new Error('请先上传一首歌曲。');
        songFeedback('正在准备试听…');
        const [resolvedSong] = await Promise.all([resolveSong(song), window.PianoSong.resume()]);
        const result = await window.PianoSong.preview(resolvedSong, songParams(song, secret));
        if (result.cancelled || !editor.open) return;
        updateSongDuration(window.PianoSong.duration);
        songFeedback(`正在试听 ${result.duration.toFixed(1)} 秒。` + (result.truncated ? '较长片段先试听前 12 秒。' : ''));
    } catch (error) { songFeedback(error.message || '试听失败，请检查音频和片段长度。'); }
});
document.getElementById('song-preview-stop').addEventListener('click', () => {
    window.PianoSong.stopPreview();
    songFeedback('已停止试听。');
});
letterSelect.addEventListener('change', () => {
    storeCurrentDraft();
    editingLetter = letterSelect.value;
    messageText.value = draft.messages[editingLetter];
    updateCount();
    feedback('');
});
messageText.addEventListener('input', updateCount);
document.getElementById('message-reset').addEventListener('click', () => {
    messageText.value = DEFAULT_CONFIG.messages[editingLetter];
    storeCurrentDraft();
    updateCount();
    feedback(`${editingLetter} 已恢复默认，保存后生效。`);
});
document.getElementById('reset-template').addEventListener('click', () => {
    draft = clone(DEFAULT_CONFIG);
    populateEditor();
    feedback('已恢复默认内容，保存后生效；取消可撤销本次修改。');
});
function collectDraft() {
    storeCurrentDraft();
    for (const key of Object.keys(LIMITS)) draft[key] = document.getElementById(`template-${key}`).value;
    draft.song = readSongSettings();
    try {
        return validateConfig(draft);
    } catch (error) {
        const invalidLetter = Array.from(LETTERS).find(letter => !draft.messages[letter].trim());
        if (invalidLetter) {
            editingLetter = invalidLetter;
            letterSelect.value = invalidLetter;
            messageText.value = draft.messages[invalidLetter];
            updateCount();
            messageText.closest('details')?.setAttribute('open', '');
            messageText.focus();
        }
        throw error;
    }
}
async function persistDraft() {
    if (songFileBusy) throw new Error('音频还在读取，请稍候再保存。');
    const editingDraft = draft;
    const next = collectDraft();
    if (isSongMode(next.song) && next.secret) {
        const metadata = await loadSong(next.song);
        const end = next.song.start + next.secret.length * 60 / next.song.bpm * next.song.beatsPerKey;
        if (end > metadata.duration + 0.000001) throw new Error(`片段结束时间为 ${end.toFixed(1)} 秒，超过歌曲长度 ${metadata.duration.toFixed(1)} 秒；请调早起点、减少每字母拍数或缩短暗号。`);
    }
    if (next.song.source === 'upload') {
        next.song = await resolveSong(next.song);
        if (!songCache.has(next.song.assetId)) {
            try {
                const id = await window.PianoSongStorage.save(next.song.data, next.song.name);
                next.song.assetId = id;
                songCache.set(id, next.song.data);
            } catch (error) { /* 无法持久保存时，仍可把音频打包到专属页面。 */ }
        }
    }
    if (!editor.open || draft !== editingDraft) throw new Error('已取消本次保存。');
    config = next;
    let saved = true;
    const localConfig = clone(config);
    if (songCache.has(localConfig.song.assetId)) localConfig.song.data = '';
    try { localStorage.setItem(storageKey, JSON.stringify(localConfig)); }
    catch (error) { saved = false; }
    // 编辑分享链接后，将地址同步为新内容，避免刷新重新载入旧版本。
    if (location.hash.startsWith('#confession=')) {
        try {
            if (config.song.source === 'upload') {
                history.replaceState(null, '', location.pathname + location.search);
            } else {
                const bytes = new TextEncoder().encode(JSON.stringify(config));
                const binary = Array.from(bytes, byte => String.fromCharCode(byte)).join('');
                const hash = btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
                history.replaceState(null, '', `#confession=${hash}`);
            }
        } catch (error) { /* 页面定制仍可继续使用。 */ }
    }
    const embedded = document.getElementById('piano-template-data');
    if (embedded) embedded.textContent = JSON.stringify(config);
    applyConfig(true);
    restorePlayback = window.PianoSong.createRestorePoint();
    return saved;
}
form.addEventListener('submit', async event => {
    event.preventDefault();
    if (saving || exporting) return;
    saving = true;
    document.getElementById('message-save').disabled = true;
    try {
        const saved = await persistDraft();
        editor.close();
        status(saved
            ? (config.secret ? '暗号已保存。按顺序弹完，即可开启隐藏告白。' : '已保存，隐藏告白暗号已关闭。')
            : '修改已生效；浏览器不允许本地保存，请下载专属页面保留。');
    } catch (error) { feedback(error.message); }
    finally { saving = false; document.getElementById('message-save').disabled = false; }
});
document.getElementById('fronclick').addEventListener('click', startPiano);
document.getElementById('write-letter').addEventListener('click', openEditor);

// The cover is a real instrument preview, using the same local note assets.
let previewTimer;
const previewKeys = document.querySelectorAll('[data-preview-letter]');
for (const button of previewKeys) {
    button.addEventListener('click', () => {
        if (isPlaying || editor.open) return;
        const letter = button.dataset.previewLetter;
        stopSounds();
        playSound(`./video/${KEY_DATA[letter].sound}.mp3`);
        for (const key of previewKeys) key.classList.remove('is-active');
        button.classList.add('is-active');
        const preview = document.getElementById('preview-message');
        preview.textContent = config.messages[letter].split('\n\n')[0];
        const panel = document.querySelector('.art-panel');
        panel.classList.remove('is-resonating');
        void panel.offsetWidth;
        panel.classList.add('is-resonating');
        clearTimeout(previewTimer);
        previewTimer = setTimeout(() => {
            button.classList.remove('is-active');
            panel.classList.remove('is-resonating');
        }, 1400);
    });
}

function cancelPendingStart() {
    startGeneration++;
    starting = false;
    const button = document.getElementById('fronclick');
    button.removeAttribute('aria-busy');
    button.disabled = isPlaying;
}
function returnToCover() {
    cancelPendingStart();
    clearTimeout(revealTimer);
    clearTimeout(previewTimer);
    isPlaying = false;
    document.body.classList.remove('is-playing');
    lastLetter = '';
    const cover = document.getElementById('yinyan');
    cover.style.opacity = 1;
    cover.style.pointerEvents = '';
    cover.inert = false;
    document.getElementById('fronclick').disabled = false;
    document.getElementById('piano-keys').hidden = true;
    document.getElementById('piano-hint').hidden = true;
    paletteLetter = '';
    paletteLayer.style.opacity = 0;
    setActiveKey();
    for (const key of previewKeys) key.classList.remove('is-active');
    document.querySelector('.art-panel').classList.remove('is-resonating');
    document.getElementById('preview-message').textContent = '把所有温柔的音符，\n都留给你。';
    applyConfig(true);
    window.scrollTo(0, 0);
}
document.getElementById('message-cancel').addEventListener('click', () => editor.close());
document.getElementById('message-close').addEventListener('click', () => editor.close());
editor.addEventListener('close', () => {
    // close 事件可能晚于下一次打开，不能清掉新一轮上传和编辑状态。
    if (editor.open) return;
    songUiGeneration++;
    restorePlayback?.();
    restorePlayback = null;
    draft = null;
});

let exporting = false;
async function exportTemplate(action) {
    if (exporting || saving) return;
    exporting = true;
    try {
        // 原生校验在折叠字段内也能显示。
        for (const field of form.querySelectorAll('input, textarea')) {
            if (!field.validity.valid) field.closest('details')?.setAttribute('open', '');
        }
        if (!form.reportValidity()) return;
        const saved = await persistDraft();
        document.getElementById('share-template').disabled = true;
        document.getElementById('download-template').disabled = true;
        feedback(action === 'download' ? '正在打包音乐和情话，请稍候…' : '正在生成专属链接…');
        if (action === 'download') {
            const portable = clone(config);
            portable.song = await resolveSong(portable.song);
            await window.PianoTemplateExport.download(portable);
            feedback('专属页面已下载，直接把 HTML 文件发给被表白人即可。');
        } else {
            await window.PianoTemplateExport.copyLink(clone(config));
            feedback('专属链接已复制，可以发给被表白人了。');
        }
        if (!saved) status('浏览器不允许本地保存，请保留下载文件或专属链接。');
    } catch (error) { feedback(error.message || '操作未完成，请重试。'); }
    finally {
        exporting = false;
        document.getElementById('share-template').disabled = false;
        document.getElementById('download-template').disabled = false;
    }
}
document.getElementById('share-template').addEventListener('click', () => exportTemplate('link'));
document.getElementById('download-template').addEventListener('click', () => exportTemplate('download'));
form.addEventListener('invalid', event => event.target.closest('details')?.setAttribute('open', ''), true);
window.addEventListener('hashchange', () => {
    if (editor.open) editor.close();
    startupMessage = '';
    config = loadConfig();
    returnToCover();
    status(startupMessage);
});
applyConfig();
if (startupMessage) status(startupMessage);
})();
