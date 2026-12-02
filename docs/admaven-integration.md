# AdMaven 接入

中英文根布局通过 `src/components/admaven-head.tsx` 在 HTML `<head>` 中输出一次异步脚本，保留 AdMaven 的原始地址和 `data-cfasync="false"`。广告位为 Website `798071`、Placement `1737682` 的 In Page Push（Native Floater）。

## 启用和停用

- 在 Cloudflare 控制台打开 **Workers & Pages → gofurry-lite → Settings → Build → Build variables and secrets**。确认投放后，在生产构建变量中添加 `GOFURRY_ADMAVEN_ENABLED`，值填 `true`，然后从已验收的生产分支重新构建并部署。预发布可独立设置自己的构建变量。 [Cloudflare Workers Builds 配置](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/#build-variables-and-secrets)
- 停用时删除变量或设为 `false`，然后重新构建并部署。广告开关由构建产物决定，Worker 运行时变量不会更新 HTML。
- 当前 Cloudflare 的生产 Git 连接指向 `main`。采用 `master` 作为生产分支时，维护者需在同一 Build 面板更新生产分支绑定，再触发生产构建。

## 验证结果

专项测试核对开关、双语页面的单次加载，以及广告脚本请求失败后的搜索和导航。浏览器测试会拦截广告请求。

开启和关闭两种静态构建均通过。开启版通过 2 项广告专项测试，关闭版通过 45 项浏览器回归。类型检查、Lint 和 4 项数据测试通过。

真实投放仍须验收桌面与手机的广告标识、关闭能力、遮挡、弹窗、跳转和通知权限，并记录第三方网络请求、Cookie、存储和数据接收方。仓库尚无广告同意流程，正式开启前需核对隐私告知及适用的同意要求。
