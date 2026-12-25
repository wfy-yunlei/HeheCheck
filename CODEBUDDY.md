# CODEBUDDY.md

This file provides guidance to CodeBuddy Code when working with code in this repository.

## Project overview

`赫赫打卡` ("Star Check-in") is a uni-app (Vue 2) application for children's daily chore tracking: complete tasks to earn stars, spend stars on rewards, collect badges, and let parents manage rules behind a local 4-digit PIN. The same codebase builds Android/iOS apps and can compile to WeChat Mini Program / H5. It is frontend-only with no backend — all state lives in the device's local storage via `uni.setStorageSync` / `uni.getStorageSync`; data does not sync across devices.

## Development commands

There is no `package.json`, no npm dependencies, and no CLI build/lint/test runner. Development is done through **HBuilderX**:

- **Import / run**: HBuilderX → 文件 → 导入 → 从本地目录导入 → select this repository root (contains `manifest.json`, `pages.json`, `main.js`, `App.vue`).
- **Run / compile**: 运行 → 运行到手机或模拟器 (Android) or 运行到微信开发者工具 (Mini Program). `.hbuilderx/launch.json` presets the Android standard-app playground.
- **Build / package**: 发行 → 原生 App 打包 (Android/iOS) or 发行 → 微信小程序. Builds and cached APKs go to `unpackage/` (do not hand-edit).
- **App config**: `manifest.json` — appid `__UNI__4D7B0D6` (DCloud test ID), `vueVersion: 2`, `compilerVersion: 3`, `usingComponents: true`, version `1.0.3` / `100`, `mp-weixin.appid` `wx618c7fd729f2a631`. Android splashscreen paths point to absolute files under `C:/Users/11377/Downloads/`, so packaging on another machine requires updating them. `androidPrivacy.json` sets `"prompt": "none"`.
- **Tests and lint**: none configured. Verification is manual via HBuilderX compile / simulator / on-device run.

Conventions to preserve: Vue 2 single-file components (`.vue`), ES module imports of CommonJS helpers (`import store from '@/utils/store'`), `uni.*` APIs, 2-space indentation, no semicolons, CSS custom properties from `App.vue` for theming.

## Architecture

### App shell

- `main.js` — entry point; creates the Vue app with `App.mpType = 'app'` and mounts it.
- `App.vue` — on `onLaunch`/`onShow`, calls `theme.applySystemTheme()` (with a 200 ms delayed retry for cold starts) and starts a 60-second `setInterval` calling `reminder.checkAndNotify()`. Holds the global stylesheet: CSS custom properties on `page` (`--primary`, `--primary-dark`, `--grad-start`, `--grad-end`, `--bg`, `--soft`, `--tint`, `--icon-bg`) plus reusable classes (`.page`, `.hero`, `.section`, `.card`, `.empty`, `.muted`, `.mask`, `.modal`, `.confirm-*`, `.form-*`, `.emoji-*`, `.btn-*`).
- `pages.json` — registers the four pages and the four-item `tabBar` (首页 / 任务 / 奖励 / 我的); `globalStyle` has an orange nav bar.
- `uni.scss` — SCSS theme variables mirrored from the CSS custom properties.
- `static/` — currently empty; icons and splash assets are referenced from `unpackage/res/icons/` and `C:/Users/11377/Downloads/`.

### Pages

Four Vue 2 SFCs under `pages/`, one per tabBar tab (titles in `pages.json`):

- `pages/index/index.vue` (赫赫打卡) — today's star balance with animated count-up and flying-star celebration on check-in, daily progress bar, per-task check-in buttons with praise confirmation modal, toast notices for full attendance and newly unlocked badges, reminder banner from `reminder.getHomeNotice()`, and 7-day makeup check-in (补卡) gated by the parent gate.
- `pages/tasks/tasks.vue` (任务管理) — task CRUD via a bottom-sheet modal with emoji picker and star value (1–99); add/edit/delete require parent-gate verification.
- `pages/rewards/rewards.vue` (奖励商城) — reward CRUD (cost 1–9999) behind the parent gate, redemption with confirmation modal, and recent redemption records (30) with same-day undo.
- `pages/profile/profile.vue` (我的) — theme switcher, profile editing (nickname, emoji or custom image avatar via `uni.chooseImage` → `uni.compressImage` → `uni.saveFile`, signature), stats (total earned, check-in days, streak, redemption count, 7-day bar chart from `getDailyStats(7)`), badge collection (19 badges in 4 categories), star history (60 records) with same-day undo, and a parent panel for reminder toggle, PIN change, JSON backup export/import, and full data reset.

**Shared page pattern**: every page imports `@/utils/store`, `@/utils/theme`, `@/utils/theme-mixin`, and `@/components/parent-gate/parent-gate.vue`, declares `mixins: [themeMixin]` and `components: { ParentGate }`, and refreshes in `onShow()` via `refresh()` (sets `themeStyle`, calls `theme.applySystemTheme()`, reads store getters/decorators into data). `themeMixin` supplies `themeStyle` and subscribes to `uni.$on('themeChanged')` so switching themes propagates to all live pages without a tab-switch flash. User actions call store commands and show `uni.showToast` feedback. Because `onShow` refreshes, cross-page state changes are picked up automatically when switching tabs.

### Data layer — `utils/store.js`

Single central CommonJS module holding all persistence and business logic; pages never touch storage directly. Keys:

- `starcheck_init` — one-time seed flag; `init()` seeds defaults on first access of any getter.
- `starcheck_tasks` — array of `{ id, name, icon, stars, lastDone }`; `lastDone` is a `YYYY-MM-DD` key for once-per-day check-in.
- `starcheck_rewards` — array of `{ id, name, icon, cost }`.
- `starcheck_stars` — current balance (number, seeded to `0`).
- `starcheck_records` — activity log `{ id, type: 'checkin' | 'redeem' | 'bonus' | 'badge', refId, date?, makeup?, title, stars, ts, timeStr }`, newest first, capped at 200. `'bonus'` records are legacy full-attendance rewards (current code only records the date, no extra stars); `'badge'` records log achievement star rewards (not undoable).
- `starcheck_stats` — `{ dates: [], totalEarned, redeemCount, fullDates: [] }`; `fullDates` tracks days where all tasks were completed (legacy migration from `'bonus'` records in `fullDatesList()`).
- `starcheck_taskstats` — `{ [taskId]: { dates: [], totalEarned } }`.
- `starcheck_profile` — `{ name, avatar, avatarImage, signature }`; default name `赫赫宝宝`.
- `starcheck_theme` — selected theme id (read/written by `utils/theme.js`, included in backups).
- `starcheck_parent` — `{ pin }` 4-digit local PIN (plain text on device; UI guard only, not cryptographic security).
- `starcheck_reminder` — `{ enabled, lastNotifyDate }`; legacy configs with `time`/`days` are migrated to this shape by `getReminder()`.
- `starcheck_badgerewards` — `{ [badgeId]: { stars, ts } }`; tracks one-time achievement star payouts so rewards cannot be claimed twice.

Store API (`module.exports`, imported with `import store from '@/utils/store'`):

- Getters: `getTasks`, `getRewards`, `getStars`, `getRecords`, `getStat`, `getProfile`, `getDailyStats(days)`, `getReminder`, `getPendingTaskCount`, `getBadgeCategories`, `getMakeupTasks(date)`, `recentDates(days, includeToday)`, `calcStreak()`, `calcBadges()`, `hasParentPin()`, `verifyParentPin(pin)`.
- Mutators: `saveTasks(list)`, `saveRewards(list)`, `saveProfile(profile)`, `saveReminder(r)`, `setParentPin(pin)`, `clearParentPin()`, `resetAll(options)` (`{ clearParent: true }` also clears the PIN).
- Decorators (enriched copies for rendering): `decorateTasks()` adds `doneToday`, `streak`, `totalEarned`; `decorateRewards()` adds `canRedeem`.
- Commands: `checkIn(id)` (once per task per day; awards stars, adds record, updates global/per-task stats and full-attendance date tracking, returns `{ ok, stars, fullBonus, newBadges }`), `redeem(id)`, `undoRecord(id)` (only today's `checkin`/`redeem` record with `refId`; reverses stars, stats, task `lastDone`, and full-attendance date tracking), `makeupCheckIn(id, date)` (only the last 7 completed days, backdated record at 20:00, awards stars/stats/badges), `exportData()`, `importData(jsonOrObject)`.

Key business rules: date keys use local time via `dateKey()`; `streakFromDates()` counts back from today, or yesterday if today has no check-in; `BADGE_DEFS` defines 19 badges across `坚持 / 全勤 / 积累 / 兑换`, each with a `reward` of 1–5 stars scaled to difficulty (clamped by `badgeRewardStars`). Streak unlock dates come from consecutive `stat.dates`; other thresholds come from `fullDatesList().length`, `totalEarned`, `stat.dates.length`, `redeemCount`. `checkIn`, `makeupCheckIn`, and `redeem` snapshot `calcBadges()` before mutating state, then call `diffNewBadges()` + `grantBadgeRewards()` to award stars once per badge (`starcheck_badgerewards`, `'badge'` record, `stat.totalEarned`) and return `newBadges` / `badgeStars`. Task IDs are `t` + `Date.now()`, reward IDs `r` + `Date.now()`, record IDs `rec_` + timestamp + random suffix. Backup format is `{ app: 'starcheck', version: 1, exportedAt, data }` covering all `BACKUP_KEYS`; the parent PIN is base64-encoded on export (custom `base64Encode`/`base64Decode` to avoid `btoa`/`atob` differences across platforms) and decoded on import. Form validation (non-empty name, star/cost ranges, 4-digit PIN) lives in the pages and `ParentGate`, not in the store.

### Themes — `utils/theme.js` and `utils/theme-mixin.js`

`utils/theme.js` defines 5 themes (`orange` default, `pink`, `blue`, `green`, `purple`) and exposes `getThemes`, `getTheme`, `getThemeStyle`, `saveTheme`, `applySystemTheme`, `applyTheme`. `applySystemTheme` updates nav bar, background, and tabBar colors via `uni.*` APIs; `getThemeStyle` returns a CSS custom-property string bound to each page root via `:style="themeStyle"`. `applyTheme(id)` saves the choice, applies system colors, and emits `uni.$emit('themeChanged', theme)`. `utils/theme-mixin.js` is the Vue mixin that initializes `themeStyle`, listens for `themeChanged`, re-applies system colors on `onReady`, and cleans up on `onUnload`.

### Reminder — `utils/reminder.js`

`checkAndNotify()` runs on a 60-second interval from `App.vue` and on `App.onShow`: if enabled, past `DEFAULT_REMIND_TIME` (`19:00`), not yet notified today, and pending tasks remain, it sets `lastNotifyDate` and creates a local notification via `plus.push.createMessage` (App-only, no-op on other platforms). `getHomeNotice()` returns a homepage banner string when today's reminder has fired and tasks are still pending.

### Parent gate — `components/parent-gate/parent-gate.vue`

Reusable modal component present on all four pages, referenced as `this.$refs.gate`. `request(action)` opens either `verify` mode (when a PIN exists) or `setup` mode (first-time 4-digit PIN setup with confirmation); `setupPin()` forces setup mode. On success it emits `update:visible` and `changed`, then invokes the queued `action`; `forgot()` resets all data and clears the PIN. Pages gate add/edit/delete of tasks and rewards, makeup check-ins, reminder settings, PIN change, backup export/import, and full reset through it.

### Celebrations — `components/fireworks/fireworks.vue`

Reusable full-screen overlay (`play(burstCount)`, `stop()`) rendering multi-burst colored particle fireworks with CSS flash rings and a 30 ms particle-tick loop. Used by `pages/index/index.vue` (check-in and makeup check-in achievements) and `pages/rewards/rewards.vue` (redemption achievements) when `newBadges` is non-empty; both pages call `stop()` in `onUnload`. Achievement notices show the badge name and `+N ⭐` reward; `pages/profile/profile.vue` displays each badge's reward amount.

### Adding a page

Create `pages/<name>/<name>.vue`, register the path in `pages.json` `pages`, and — if it is a tab — add it to `pages.json` `tabBar.list`. Include `mixins: [themeMixin]` and `<view :style="themeStyle">` on the root to match the theming pattern. Put shared styles in `App.vue` and page-only styles in the component's `<style scoped>`.
