# 钢琴情书开发指南

[返回功能与使用说明](./README.md) · [修改常见功能](#customization) · [验证改动](#testing) · [网络部署](#deployment)

项目使用原生 HTML、CSS 和 JavaScript。浏览器负责编辑、音频播放、本地存储和导出。运行网页无需安装依赖或构建项目。写信人负责定制和发送，被表白人是阅读页面并实际弹奏的人。

## 运行方式

1. **网络部署**。将[部署清单](#deployment)中的文件上传至静态网站，从网站地址打开 `index.html`。写信人可以进入编辑器并创建专属链接或离线文件，被表白人打开收到的链接或文件来弹奏。
2. **离线打开**。双击项目目录中的 [index.html](./index.html)，并保留相邻资源目录。这个入口可供开发预览和弹奏。已导出的专属 HTML 可独立打开，也可以离线编辑并重新下载。项目源码入口首次打包需要使用网络部署页面。

测试默认内容时，请使用没有保存过配置的浏览器环境，并确认地址没有 `#confession=`。离线文件和网站各自保存修改，切换入口时不会自动同步草稿。

## 文件与入口

| 文件 | 作用 | 从哪里读起 |
| --- | --- | --- |
| [index.html](./index.html) | 封面、阅读区、爱心动画、编辑器和脚本入口 | `#yinyan`、`#box`、`#box1`、`#message-editor` |
| [style.css](./style.css) | 页面布局、琴键、进度和动效 | `.is-playing`、`.is-heart-revealing`、`.is-ending` 和媒体查询 |
| [editor.css](./editor.css) | 对话框、表单、歌曲设置和窄屏布局 | `#message-editor`、`.song-timing-grid` |
| [index.js](./index.js) | 配置、输入、渲染、保存和分享入口 | `loadConfig()`、`playLetter()`、`persistDraft()`、`exportTemplate()` |
| [song-player.js](./song-player.js) | Web Audio 解码、试听和片段调度 | `window.PianoSong` |
| [song-storage.js](./song-storage.js) | 用 IndexedDB 保存和读取自选歌曲 | `window.PianoSongStorage` |
| [template-export.js](./template-export.js) | 复制专属链接、生成离线 HTML | `window.PianoTemplateExport` |
| [video/](./video/) 和 [img/](./img/) | 编号琴音、开场音、结尾音乐和站点图标 | `ASSET_PATHS` 列出离线导出所需资源 |

页面底部依次加载 `template-export.js`、`song-storage.js`、`song-player.js` 和 `index.js`。前三个脚本通过 `window` 暴露接口。主脚本立即查询 DOM 并绑定事件，调整加载方式时要确保节点和依赖已就绪。

## 配置与存储

### 配置字段

`DEFAULT_CONFIG` 定义初始值，`validateConfig()` 校验并返回新对象。当前只接受 `version: 1`。文本长度按 JavaScript 字符串的 `.length` 计算，部分表情会占两个或更多单位。

| 字段 | 限制 | 页面用途 |
| --- | --- | --- |
| `title` | 必填，60 | 浏览器标签页标题 |
| `sender`、`recipient` | 各 40，只有 `sender` 可留空 | 组合成 `#boxup` 的文字。当前 CSS 隐藏该节点。`recipient` 还用于下载文件名。 |
| `intro` | 必填，200 | 首页大标题 `#chunfeng` |
| `cover`、`opening` | 必填，分别为 12 和 2,000 | 开启后、弹第一个字母前，分别显示在 `#boxl` 和 `#boxr` |
| `secret`、`ending` | 最多 40 和 4,000 | 暗号转为大写，限 A–Z。非空时结尾必填，留空时关闭结尾。 |
| `messages` | A–Z 的 26 个键，每项非空且最多 2,000 | 每个字母的留言，默认取自 `KEY_DATA` |
| `song` | `source` 为 `notes` 或 `upload` | 缺少整个字段或旧配置使用 `builtin` 时，回退到默认钢琴旋律。 |

例如，以下对象是钢琴模式的 `song` 字段，可在浏览器开发者工具中对照保存后的数据。

```json
{
  "source": "notes",
  "name": "钢琴旋律",
  "start": 0,
  "bpm": 90,
  "beatsPerKey": 1,
  "assetId": "",
  "data": ""
}
```

上传模式需要 `assetId` 或 `data`。前者指向本地音频，后者存放完整的 Base64 音频 Data URL。文件选择阶段的上限为 `25 × 1024 × 1024` 字节，编码后的字符串另有 `36 × 1024 × 1024` 的长度上限。

### 加载优先级

`loadConfig()` 根据入口选择来源。排查「为什么打开的是另一封信」时，先看地址栏，再看文档中是否有 `#piano-template-data` 节点。

| 打开方式 | 读取顺序 |
| --- | --- |
| 带 `#confession=` 的页面 | 优先解码并校验链接内容。无效时使用默认配置。 |
| 不带分享片段的离线专属 HTML | 优先读取该文件自己的本地修改。缺失或损坏时读取内嵌 JSON，内嵌内容也无效时使用默认配置。 |
| 网站首页或直接打开的项目 `index.html` | 读取 `localStorage` 中的 `confession-piano-template-v1`，缺失或无效时使用默认配置。 |

离线文件的存储键会追加路径和内嵌内容的指纹。页面监听 `hashchange`，切换分享内容时会关闭编辑器、重新加载配置并回到封面。

### 从草稿到保存

1. `openEditor()` 复制 `config` 到 `draft`，并用 `createRestorePoint()` 保留原音频缓冲。切换字母时，`storeCurrentDraft()` 先写回当前留言。
2. `collectDraft()` 收集表单并调用 `validateConfig()`。`persistDraft()` 在自选歌曲且暗号非空时检查解码时长和片段终点。
3. `PianoSongStorage.save()` 将音频写入 IndexedDB 的 `piano-songs` 数据库、`uploads` 对象仓库。成功后本地配置保留 `assetId`，清空本地副本的 `song.data`。`resolveSong()` 可从内存缓存或 `PianoSongStorage.load()` 补回音频。
4. 保存时更新运行中的 `config` 并尝试写入 `localStorage`。浏览器拒绝持久化时，本次编辑仍可生效，应及时下载 HTML。分享和下载也先执行保存，复制失败时设置可能已经生效。

## 弹奏与音频

`startPiano()` 从封面进入弹奏状态。实体键盘使用 `keyup`，跳过输入法组合、表单输入以及带 Ctrl、Alt 或 Meta 的组合键。屏幕键盘使用 `click`。两条路径都进入 `playLetter()`。封面的试听键单独处理。

`advanceSecret()` 保留输入末尾与暗号开头匹配的最长字符串。例如暗号为 `ANNA`，输入 `A → N → A` 后，进度依次是 1、2、1。接着输入 `N → N → A` 即可完成。进度为 0 时播放 `KEY_DATA[letter].sound` 对应的琴音。

### 钢琴旋律

`playSound()` 使用 `Audio` 播放 MP3。开启时播放 `./video/55.mp3`。匹配到暗号时，按 `SECRET_MELODY[(progress - 1) % SECRET_MELODY.length]` 取音，当前共 16 个音。完成后保留最后一个音的尾音，`showEnding()` 循环播放 `./video/snjxh.mp3`。

### 自选歌曲

`PianoSong.resume()` 在用户点击时启动音频环境，`load()` 解码整首歌。`start` 为起点秒数，表单步长 0.1 秒。`bpm` 为 40–240 的整数，`beatsPerKey` 为 1、2 或 4，`count` 为暗号长度。

```text
每键时长（秒） = 60 / bpm × beatsPerKey
第 i 段起点（秒） = start + i × 每键时长       （i 从 0 开始）
暗号片段终点（秒） = start + count × 每键时长
```

- `preview()` 检查整段是否放得下，实际试听最多 12 秒。`stopPreview()` 停止试听。
- `playStep(progress - 1, options)` 按顺序排队，位置跳变或节奏变化会重置队列。进度归零时，主脚本调用 `stop()` 并播放普通琴音。
- 最后一段使用同一个音源播到歌曲结束。主脚本按返回的 `endsInMs` 等到暗号片段终点，再调用 `revealEnding()`。等待期间 `endingPending` 会阻止重复输入。

## 分享与离线导出

**专属链接** 由 `copyLink()` 把配置序列化为 JSON，按 UTF-8 编码，再转换成 Base64URL，写入 `#confession=`。自选歌曲、本地文件、回环地址及常见内网地址会被拒绝。完整网址超过 24,000 个字符时也无法复制。编码内容可还原，暗号仅用于控制阅读进度。

**单文件 HTML** 由 `exportTemplate('download')` 补齐歌曲数据，再交给 `PianoTemplateExport.download()`。网站通过 HTTP(S) 读取源码页面和资源。离线单文件直接复用内嵌资源。排查离线缺失时，检查导出文件中的以下内容。

| 导出内容 | 用途 |
| --- | --- |
| `#piano-template-data` | 本封信的 JSON，包含自选歌曲的完整数据 |
| `window.PIANO_ASSETS` | 从 `ASSET_PATHS` 读取的琴音、背景音乐和图标，按相对路径查找 |
| `window.PIANO_SOURCE_HTML` 和 `[data-piano-source]` | 保存原始页面及内联脚本、样式，供离线再次导出 |

新增图片或音频时，检查 `ASSET_PATHS`、`readAsset()` 的媒体类型和页面引用。当前导出器会替换站点图标，琴音通过 `assetURL()` 查找。普通 `<img src>` 和 CSS 中的 `url()` 需要另行处理，单把路径加入资源清单仍可能导致离线缺图。

<a id="customization" name="customization"></a>

## 修改常见功能

| 想改什么 | 需要同步检查的地方 |
| --- | --- |
| 默认留言和封面 | 修改 `KEY_DATA[字母].message` 和 `DEFAULT_CONFIG`。保留 A–Z 全部键。封面试听仅取留言首段。 |
| 旋律和琴音 | 修改 `SECRET_MELODY` 或 `KEY_DATA` 的 `sound`。新增编号时放入对应的 `video/编号.mp3`，再更新 `ASSET_PATHS`。旋律长度变化时同步 `#notes-help` 和 README。 |
| 背景与屏幕键盘 | `changePalette()` 使用 `NOTE_PALETTES`。键位由 `KEYBOARD_ROWS` 排列。屏宽不超过 1024px 或符合 `(hover: none) and (pointer: coarse)` 时显示屏幕键盘。 |
| 新增文本字段 | 在表单中添加 `id="template-字段名"` 的控件，更新 `LIMITS`、`DEFAULT_CONFIG` 和 `applyConfig()`。在校验前为旧数据补默认值，避免既有链接因缺字段失效。 |
| 暗号长度或节奏范围 | 同步表单约束、`validateConfig()`、`persistDraft()` 和播放器的 `settings()`。核对预览、保存和弹奏使用同一套时长计算。 |

渲染用户文字时沿用 `textContent` 或文本节点。把 JSON 嵌入脚本时保留 `jsonForScript()` 的转义处理，并确保字符集声明在大段音频数据之前。

<a id="testing" name="testing"></a>

## 验证改动

用独立的浏览器配置做手动回归，避免覆盖日常写好的信。检查浏览器控制台是否有脚本报错或资源加载失败。

| 操作 | 预期结果 |
| --- | --- |
| 试听封面琴键，再开启默认情书并输入 `ILOVEYOU` | 初始进度为零，弹完后进入告白。长按字母直到松开只触发一次。 |
| 把暗号设为 `anna`，修改 N 的留言并保存，刷新后开启情书，输入 `ANANNA` | 提示显示 `ANNA`。第三键的进度回到 1，两个连续的 N 显示同一段新留言，最后进入告白。 |
| 恢复默认后取消，再打开编辑器。随后清空暗号并保存 | 取消保留原设置。暗号为空时可以自由弹奏，不再进入结尾。 |
| 选择长于 14 秒的歌曲，设置 `ANNA`、起点 10 秒、120 BPM、每键 2 拍，试听并快速弹完 | 试听 4 秒。四段顺序播放，经过歌曲第 14 秒时开始转场，余音继续。把起点改到离曲终仅剩 1 秒时应无法保存。 |
| 断网后打开项目 `index.html` 和已导出的专属 HTML | 项目源码入口能编辑和弹奏，但依赖同目录文件且不能首次打包。专属 HTML 能独立编辑、弹奏和再次下载。 |
| 从网站下载带有自选歌曲的 HTML，断网打开，编辑后再次下载 | 两次导出的文件均能独立打开，文字、琴音和自选歌曲可用。 |
| 在窄屏和宽屏上试弹，并打开系统的减少动态效果选项 | 窄屏可触控，宽屏可用实体键盘，减少动效时直接显示完整告白。 |

<a id="deployment" name="deployment"></a>

## 网络部署

将以下文件和目录按原有相对路径发布到同一个公开的静态站点，设置默认首页为 `index.html`。

```text
index.html
index.js
style.css
editor.css
song-player.js
song-storage.js
template-export.js
img/
video/
```

1. 访问发布地址，检查浏览器网络面板，确认样式、脚本、图标和音频能正常读取。导出会读取资源清单中的每一项，即使本次弹奏没有用到该音符。
2. 用钢琴模式保存一封带中文和换行的测试信。复制专属链接，在另一个浏览器中打开，确认文字、暗号和结尾一致。
3. 换成自选歌曲，下载 HTML 并离线复测。如果在线弹奏正常但导出失败，优先检查资源路径的大小写、`ASSET_PATHS` 和返回的文件内容。

### 更新离线文件

已导出的专属 HTML 包含页面、样式、脚本和所需音频。修改源码后，已有的单文件不会自动更新。需要新的离线文件时，在新版网站或项目入口中打开「写一封我的」，保存后点「下载专属页面」。


## 可视化创作工坊（实验版）

从项目根目录打开 studio.html，进入独立的创作工坊。它不会替换原有 index.html，也不会改变原钢琴体验的行为。

| 文件 | 作用 |
| --- | --- |
| studio.html | 工坊页面入口 |
| studio.css | 编辑器布局与主题样式 |
| studio.js | 组件编辑、草稿保存、预览和 JSON 导入/导出 |
| schema/experience.schema.json | 版本化作品数据 Schema |
| ARCHITECTURE.md | 产品目标、架构边界和后端规划 |

工坊目前支持标题、文字、HTTPS 图片 URL、钢琴体验占位、互动按钮和分隔线。可调整名称、内容、颜色、强调色、对齐方式和字号；支持组件上移/下移、删除、三种主题、互动触发器与动作配置、本地草稿和 JSON 导入/导出。

互动预览现已具备可执行的轻量运行时：打开「预览」后，访客可以点击预览琴键，或在桌面端按 A–Z 实体键盘输入。每次弹键会触发 `piano.key` 事件；输入完成指定字母序列会触发 `piano.sequence.complete`；打开预览时触发 `scene.enter`；点击预览中的按钮触发 `button.click`。事件动作支持显示文字、揭晓隐藏内容、播放目标组件的强调动效，以及播放提示音。

事件目标规则：
- `piano.key`、`scene.enter` 和 `button.click`：填写组件名称或组件 ID，作为动作目标。
- `piano.sequence.complete`：填写要弹奏的字母序列，例如 `ILOVEYOU`；若要指定揭晓组件，写成 `ILOVEYOU -> 最终告白`。只写序列时，`scene.reveal` 会揭晓预览中所有隐藏文字。
- `text.show` 会显示指定文字组件；`effect.play` 会播放该组件的强调动画；`audio.play` 播放提示音。

钢琴体验目前是工坊预览内置的轻量 Web Audio 音符键盘，不会改写或替换正式页面的钢琴引擎。桌面端支持实体键盘，预览也提供可点击琴键；移动端可直接触屏弹奏。工坊仍未接入账号、云端数据库、资源上传和服务端分享 API。不要把本地 JSON 导出误认为已发布的在线分享链接。

桌面端隐藏屏幕琴键是原有体验的约束。不要为了工坊调整而修改 index.js 中的输入/键盘显示策略。验证时分别检查宽屏实体键盘输入和触屏设备的屏幕键盘。


### 视觉素材与动效（实验版）

工坊现已增加 SVG 装饰和背景效果组件，并提供安全的内置素材预设：

- 统一素材库：把原页面弹奏字母时使用的星形装饰归纳为五角星、双环星、罗盘星、星冠、交叠星、彗星星；同时收录爱心、花朵、音符。素材库按「星形与星芒」「情感符号」「背景预设」分组，点击素材卡片即可添加到画布。
- 使用内置 SVG 图形模板，不把用户输入的 SVG/HTML 当作可执行内容。
- 背景效果：极光渐变、星空、落日、柔粉、信纸。
- 组件动效：无、淡入、漂浮、呼吸、闪烁。
- 支持 `prefers-reduced-motion`，尊重访客的减少动态效果系统设置。

当前仍是预设型视觉编辑，不是任意 SVG 源码编辑器，也尚未提供图片文件上传、视频背景、粒子系统、时间轴动画编辑或云端素材库。后续可在安全的资源模型和运行时成熟后扩展。


## 图层状态
组件支持可选布尔字段 `hidden` 和 `locked`。`hidden` 控制编辑画布及预览是否渲染该组件；`locked` 阻止属性编辑、排序和删除。图层面板提供可见性与锁定状态的显式切换，解锁后恢复编辑能力。
