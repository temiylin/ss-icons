# SS Icons

跨端单色图标源。`icons/<分类>/<名称>.svg` 是图形的唯一维护位置，`aliases.json` 存放指向正式名称的历史别名。应用保留渲染逻辑、图片路径解析及其自有字体映射。

使用 Node 20 或以上运行 `npm test` 和 `npm run build`，无需安装依赖。打开 `dist/index.html` 可以离线搜索名称、分类及别名并下载原图。`dist/registry.json` 提供版本、图形、分类及别名。`dist/ss-icons.generated.ts` 是适合 uni-app 静态导入的离线快照。

## 维护和升级

新增图标使用小写短横线名称、24 × 24 画布、纯黑单色形状、圆角和约 2 单位描边。实心版加 `-fill`。纯对勾 `check` 用于已有选中背景的控件，`success` 自带圆圈。保留历史图标的原始 viewBox。图形只允许 path、rect、circle、polyline。提交前检查小尺寸和两种背景。

更新 package.json 版本，运行测试和构建。发布时推送对应 `v` 标签，在私有 Release 附上 `dist` 中的三个文件。助手项目从指定版本获取 `ss-icons.generated.ts`，替换 `src/shared/ss-ui/ss-icons.generated.ts` 后在助手运行 `node scripts/check-ss-icons.mjs`、`pnpm type-check` 和 `pnpm build:mp-weixin`。快照应与消费端组件一起保存，构建无需联网或依赖相邻仓库。回退时恢复上一个版本的快照并重跑检查。

## 来源

0.1.0 从 TradeCore 商家助手 ss-icon.vue 提取 72 个已有图形，新增 download、send、trash、refresh。现有图形沿用原项目的使用范围，未逐个核实上游许可。仅供内部使用。外部字体和品牌资源保留在消费项目中。
