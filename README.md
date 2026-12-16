# SS Icons

在线预览：<https://temiylin.github.io/ss-icons/>

跨端图标源。`icons/<分类>/<名称>.svg` 是各图标单色版本的唯一维护位置，`originals/<名称>.svg` 可选存放同名图标的原色版本，`aliases.json` 存放指向正式名称的历史别名。应用保留渲染逻辑、图片路径解析及其自有字体映射。

使用 Node 20 或以上运行 `npm test` 和 `npm run build`，无需安装依赖。打开 `dist/index.html` 可以按中文分类浏览，离线搜索中英文名称或别名。点击卡片复制正式英文 `name`，例如 `printer`。悬停或键盘聚焦卡片后，可分别复制 SVG 源码和名称。触屏上直接显示两个按钮。`dist/registry.json` 提供版本、图形、分类及别名。`dist/ss-icons.generated.ts` 是适合 uni-app 静态导入的离线快照。

## 维护和升级

新增图标使用小写短横线名称、24 × 24 画布、纯黑单色形状、圆角和约 2 单位描边。实心版加 `-fill`。纯对勾 `check` 用于已有选中背景的控件，`success` 自带圆圈。保留历史图标的原始 viewBox。单色图形只允许 path、rect、circle、polyline。原色资源使用与单色图标同名的 SVG，可选多色 path，保留各层颜色和顺序，且不能使用脚本、外链、事件或 CSS。目录预览按类型显示，复制原色图标时返回原色 SVG。补全 `preview/labels.mjs` 中文名称。提交前检查小尺寸和两种背景。

更新 package.json 版本，运行测试和构建。发布时推送对应 `v` 标签，在私有 Release 附上 `dist` 中的三个文件。助手项目从指定版本获取 `ss-icons.generated.ts`，替换 `src/shared/ss-ui/ss-icons.generated.ts` 后在助手运行 `node scripts/check-ss-icons.mjs`、`pnpm type-check` 和 `pnpm build:mp-weixin`。快照应与消费端组件一起保存，构建无需联网或依赖相邻仓库。回退时恢复上一个版本的快照并重跑检查。

## 多端协作与 PR 规范

各端（POS、商家助手、会员端、商家后台）共用的图标统一在本仓库维护。提交 PR 前请遵守以下约定：

- **先查再补**：先在[在线预览](https://temiylin.github.io/ss-icons/)搜索是否已有可用图标，避免重复建设。
- **缺项与语义修正均可提 PR**：如缺失跨端通用图标，或发现原有图标的图形与名称/业务语义不符、需要修正或拆出新图标时，均可直接提交 PR。
- **保持向后兼容**：涉及已有图标改名或语义拆分时，需在 `aliases.json` 保留旧名称指向，避免影响已上线端。
- **各端独有图形留在本端**：如 POS 端读卡/扫码动效插画等大尺寸硬件交互图或纯 CSS 装饰图形，不放进本库，由各端本地维护。
- **PR 自检**：按「维护和升级」中的 SVG 规范制作并补全 `preview/labels.mjs` 中文名称，本地运行 `npm test` 与 `npm run build` 通过后再提交；合入 `main` 后会自动触发 GitHub Pages 更新在线预览页。

## 来源

0.1.0 从 TradeCore 商家助手 ss-icon.vue 提取 72 个已有图形，新增 download、send、trash、refresh。现有图形沿用原项目的使用范围，未逐个核实上游许可。仅供内部使用。

## 0.4.0 POS 端跨端通用图标补齐

对照 POS 端图标总览补齐 16 个多端通用图标：后台服务 `server`、有线网络 `ethernet`、移动网络 `cellular`、网络断开 `wifi-off`、语音播报 `volume`、退格 `backspace`、全屏 `fullscreen`、自定义金额 `custom-amount`、方向箭头 `move-left` / `move-right` / `move-up` / `move-down`、双箭头 `chevrons-left` / `chevrons-right`、向上三角 `caret-up` 与安全校验 `shield-check`。

## 0.3.0 常见设备和操作图标

新增通知、无线网络、键盘、上一页/下一页、人民币、扫码支付、会员卡及收银终端图标。刷新、打印、时钟、扫码和设置图标在前一版本中已存在。助手的地磅图标业务调用统一使用 `platform-scale`，旧名称只保留别名兼容。

## 0.2.0 助手旧名称迁移

原项目 5109191 的 134 个名称均支持短名称和 card-icons- 前缀。应用由 ss-icon 处理旧双类名。卡片复制正式名称。带立杆的蓝牙地磅秤使用 `platform-scale`，旧名 `frame-1896` 仍可用。普通电子秤使用 `scale`，打印机使用 `printer`。以 icons 目录的 SVG 为准，构建和运行均无需原字体。

支付与品牌类的单色资源保留原项目轮廓或其简版。iconfont-5109191.json 记录字码、源文件指纹和提取的图形清单。原轮廓按外接框等比缩放到 24 单位画布，授权范围沿用原项目。银联和云闪付使用适配小尺寸的单色简版，保留并放大中文标识，以 `fill-rule="evenodd"` 镂空。它们适用于界面图标，不作为完整品牌标志使用。更新别名时同步运行覆盖测试。

## 原色与单色

`registry.json` 中的 `originals` 和快照中的 `iconOriginalSvgs` 保存六个支付标识的原色版本。它们来自项目 5109191 的 SVG Symbol，来源指纹和映射见 `iconfont-5109191.json`。扫呗和云闪付只裁去画布空白，保留源路径、图层顺序和颜色。通用 `wechat`、`alipay` 仍为单色。

助手 `<ss-icon name="pay-saobei" />` 默认显示原色。`color-mode="auto"` 在指定白色的按钮上沿用反白，`color-mode="original"` 优先显示原色，`color-mode="mono"` 使用可着色的单色版本。无原色资源时自动使用单色。`cf-c73` 和 `icon-test` 分别兼容 `clipboard-return` 和 `list`，`sampling` 表示采样称重。
