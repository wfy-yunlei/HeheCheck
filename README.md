# 赫赫打卡（HeheCheck）

一款面向儿童的日常任务打卡应用：完成每日任务获得星星，用星星兑换奖励，解锁成就徽章与宝箱；家长可通过本地 4 位数字密码管理任务、奖励与提醒设置。

基于 uni-app（Vue 2）开发，可编译为 Android / iOS App，也可发布到微信小程序与 H5。**纯前端应用，无需后端**：所有数据保存在设备本地存储中，不会跨设备同步。

## 功能特性

- **每日打卡**：任务列表一键打卡，每项任务每天限打卡一次，获得对应星星；展示今日进度、连续打卡天数与星星动效。
- **7 天补卡**：可对最近 7 个已完成日期补打卡，需通过家长验证。
- **奖励商城**：自定义奖励与所需星星数，兑换前二次确认，支持当日撤销兑换记录。
- **成就体系**：42 枚徽章（坚持 12 / 全勤 8 / 积累 15 / 兑换 7），解锁时发放 1–5 颗星奖励；12 档成就宝箱按解锁成就数开启，奖励 2–15 颗星。
- **庆祝反馈**：烟花、宝箱光效、成就通知栈与内置音效（`static/sound/`）。
- **主题与个性化**：5 套主题（橙 / 粉 / 蓝 / 绿 / 紫），支持昵称、签名、Emoji 或自定义图片头像、近 7 天统计与星光记录。
- **家长门禁**：首次使用设置 4 位 PIN，任务/奖励增删改、补卡、提醒与数据管理均需验证。
- **每日提醒**：每天 19:00 若仍有未完成任务，App 端发出本地通知（仅 App 端生效）。
- **数据备份与恢复**：家长面板支持导出/导入 JSON 备份，以及一键重置全部数据。

## 技术栈

- uni-app + Vue 2（SFC），`compilerVersion: 3`
- 无 `package.json`、无 npm 依赖，通过 HBuilderX 开发与编译
- 本地持久化：`uni.setStorageSync` / `uni.getStorageSync`
- App 端通知与音效依赖 `plus.push`、`uni.createInnerAudioContext`

## 快速开始

1. HBuilderX → **文件 → 导入 → 从本地目录导入**，选择本仓库根目录（包含 `manifest.json`、`pages.json`、`main.js`、`App.vue`）。
2. 运行调试：
   - **运行 → 运行到手机或模拟器**（Android，`.hbuilderx/launch.json` 已预设标准 App 运行基座）；
   - 或 **运行 → 运行到微信开发者工具** 预览小程序。
3. 打包发布：
   - **发行 → 原生 App 打包**（Android / iOS）；
   - 或 **发行 → 微信小程序**。
   - 编译产物与缓存位于 `unpackage/`，请勿手工修改。

> **打包前注意**：`manifest.json` 中 Android 启动图指向 `C:/Users/11377/Downloads/` 下的绝对路径，在其他机器上打包需先替换为有效路径；当前 `appid` 为 DCloud 测试 ID `__UNI__4D7B0D6`，微信小程序 appid 为 `wx618c7fd729f2a631`，正式发布前请替换为自己的账号配置。

## 目录结构

```text
├── App.vue                       # 应用入口样式、主题变量、定时提醒
├── main.js                       # Vue 实例挂载
├── manifest.json                 # App / 小程序配置
├── pages.json                    # 页面注册、tabBar 与全局样式
├── uni.scss                      # SCSS 主题变量
├── androidPrivacy.json           # App 隐私配置
├── pages/
│   ├── index/index.vue           # 首页：今日星星、打卡、补卡、提醒
│   ├── tasks/tasks.vue           # 任务管理
│   ├── rewards/rewards.vue       # 奖励商城与兑换记录
│   └── profile/profile.vue       # 我的：统计、徽章、宝箱、主题、家长面板
├── components/
│   ├── parent-gate/              # 家长验证弹窗
│   ├── fireworks/                # 烟花动画
│   ├── chest-effect/             # 宝箱开启光效
│   └── notice-stack/             # 成就 / 全勤通知栈
├── utils/
│   ├── store.js                  # 全部本地存储与业务逻辑
│   ├── theme.js / theme-mixin.js # 主题切换与页面同步
│   ├── reminder.js               # 每日提醒与首页提示
│   └── firework-sound.js         # 音效播放
└── static/sound/                 # 内置音效 WAV
```

## 数据与备份说明

所有业务数据由 `utils/store.js` 统一管理，页面不直接读写存储。主要键名以 `starcheck_` 为前缀，包括任务、奖励、星星余额、记录（最多 200 条）、统计、个人资料、主题、家长 PIN、提醒设置、徽章奖励、宝箱与展示徽章等。

- 备份格式为 `{ app: 'starcheck', version: 1, exportedAt, data }`，其中家长 PIN 在导出时做 Base64 编码、导入时解码。
- 家长 PIN 以明文保存在本机，仅作为防止儿童误操作的界面门禁，不具备加密安全强度。
- 清除应用数据或重置后无法恢复，建议定期导出 JSON 备份。

## 开发约定

- 保持 Vue 2 单文件组件风格，2 空格缩进、无分号，主题样式使用 `App.vue` 中的 CSS 自定义属性。
- 页面统一混入 `utils/theme-mixin.js` 并在根节点绑定 `:style="themeStyle"`，在 `onShow()` 中刷新数据。
- 新增页面需在 `pages.json` 注册；更多架构细节见 [CODEBUDDY.md](CODEBUDDY.md)。
