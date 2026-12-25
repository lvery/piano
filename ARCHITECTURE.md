# 钢琴情书：可自定义创作平台架构

## 产品方向

平台由模板中心、创作工坊和分享体验页组成。模板提供起点，创作工坊允许用户自由组合组件与互动事件，分享体验页无需登录即可访问公开作品。原有钢琴体验是核心能力，平台化过程中应复用原音频引擎，不重写它。

## 当前实现

- 原始体验入口：index.html。
- 可视化创作工坊 MVP：studio.html。
- 组件：标题、文字、图片 URL、钢琴体验占位、互动按钮、分隔线。
- 支持组件属性编辑、顺序调整、删除、三种主题、事件配置、本地草稿、JSON 导入/导出和预览。
- 作品格式定义：schema/experience.schema.json。
- 工坊只处理受限 JSON 数据，不执行用户 JavaScript。
- 原项目桌面端隐藏屏幕琴键策略不修改。现有页面在宽屏鼠标设备上使用实体键盘输入；窄屏或触屏设备显示屏幕琴键。后续任何 UI/CSS 改动都必须回归验证。

## 目标架构

    src/
      app/                 # 启动、路由和全局状态
      engine/
        piano/             # 复用现有钢琴音频与输入逻辑
        renderer/          # 组件渲染器
        events/            # 受限事件解释器
      features/
        templates/         # 模板库
        studio/            # 可视化编辑器
        sharing/           # 分享与发布
        dashboard/         # 作品管理
      domain/
        experience/         # 作品、场景、组件、事件模型
      infrastructure/
        persistence/        # 本地草稿与云端持久化
        media/              # 图片、音频、字体资源
        api/                # 服务端 API

目前仓库仍是无构建步骤的原生 HTML/CSS/JavaScript 项目。不要一次性迁移到大型框架。先稳定作品 Schema 和渲染边界，再逐步引入 Vite/TypeScript。

## 作品数据模型

作品由元信息、主题、资源、场景、组件和事件组成。组件只描述数据，不保存可执行代码。

- schemaVersion：数据格式版本，用于未来迁移。
- components：有序组件列表，组件类型必须来自白名单。
- events：触发器到动作的声明式映射。
- assets：后续资源管理使用，上传内容由服务端校验和存储。
- theme：主题标识，不允许任意 CSS/HTML 注入。

## 事件系统设计约束

触发器白名单建议包括 scene.enter、piano.key、piano.sequence.complete、button.click、timer.elapsed。
动作白名单建议包括 text.show、audio.play、scene.reveal、effect.play。

事件解释器必须校验参数、限制循环和执行时长。禁止 eval、Function、任意脚本、任意 HTML 注入和不受控 URL。外部图片仅允许 HTTPS；上传媒体应经过 MIME、大小和权限校验。

## 发布平台下一阶段

当前工坊是本地创作 MVP，不是多人在线平台。以下能力需要后端和部署配置，不能仅靠静态页面安全实现：

1. 用户身份验证与作品所有权。
2. PostgreSQL 保存作品、模板、版本和分享状态。
3. 对象存储保存图片、音频和字体。
4. 发布 API 生成不可预测的分享 ID。
5. 分享权限：公开、仅凭链接、私密、撤销。
6. 作品版本历史、删除和资源清理。
7. 服务端 Schema 校验、速率限制、上传限制和滥用防护。

建议 API：

- POST /api/experiences 创建草稿
- GET /api/experiences/:id 读取有权访问的草稿
- PATCH /api/experiences/:id 更新草稿
- POST /api/experiences/:id/publish 发布
- POST /api/experiences/:id/unpublish 撤销分享
- GET /api/share/:shareId 读取公开作品
- POST /api/assets 上传资源

## 体验端必须保持的规则

- 分享体验页无需登录。
- PC 端隐藏屏幕琴键，保留现有电脑键盘输入。
- 手机/触屏端显示屏幕琴键。
- 作品中的钢琴组件调用同一个 Piano Engine。
- 告白内容使用文本节点渲染，不把用户输入当 HTML。
- 分享者可以撤销链接；撤销后公开读取立即失效。
- 不允许公开作品读取或覆盖其他用户的私有草稿。

## 验收清单

- [ ] 现有首页、编辑器、弹奏、音频和离线导出功能不回归。
- [ ] 宽屏桌面端（视口宽度大于 1024px）不显示屏幕琴键，实体键盘可弹奏。
- [ ] 窄屏和触屏设备显示屏幕琴键并可触控。
- [ ] 创作工坊可添加、选择、编辑、排序和删除组件。
- [ ] 刷新后本地草稿仍存在。
- [ ] JSON 导出后可重新导入，内容保持一致。
- [ ] 非 HTTPS 图片地址被拒绝。
- [ ] 导入未知组件类型、超长文本或错误版本时被拒绝或安全降级。
- [ ] 工坊预览不执行任何用户脚本。
- [ ] 在线账号、云存储和分享 API 在后端上线前不宣称已支持。


## 视觉系统扩展

视觉层由页面背景、内容组件、装饰素材和动效组成。创作工坊第一步采用白名单预设：

- 背景：aurora、stars、sunset、blush、paper。
- SVG 装饰：heart、star、flower、music。
- 动效：none、fade、float、pulse、sparkle。

SVG 由内置模板渲染，用户数据只能选择预设 ID，不允许直接注入任意 SVG/HTML/脚本。动效需要尊重 `prefers-reduced-motion`，并避免同时运行大量无限动画。

后续可增加上传的静态 SVG（服务端净化、移除脚本/外部引用/事件属性）、图片与视频背景、分层背景、粒子特效、动画时间轴、场景过渡和素材库。上传资源需要类型检测、大小限制、访问控制、病毒扫描或安全处理及 CDN 存储。
