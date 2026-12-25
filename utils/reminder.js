// 赫赫打卡 - 本地提醒检查与通知

import store from '@/utils/store'

const DEFAULT_REMIND_TIME = '19:00'

function pad(n) {
  return n < 10 ? '0' + n : '' + n
}

function dateKey(d) {
  const day = d || new Date()
  return day.getFullYear() + '-' + pad(day.getMonth() + 1) + '-' + pad(day.getDate())
}

function getHomeNotice() {
  const r = store.getReminder()
  if (!r.enabled || r.lastNotifyDate !== dateKey()) return ''
  const pending = store.getPendingTaskCount()
  if (pending <= 0) return ''
  return '⏰ 今日还有 ' + pending + ' 项任务未完成，快来打卡吧～'
}

function isHomePage() {
  const pages = typeof getCurrentPages === 'function' ? getCurrentPages() : []
  const current = pages.length ? pages[pages.length - 1] : null
  return !!(current && current.route === 'pages/index/index')
}

function checkAndNotify() {
  const r = store.getReminder()
  if (!r.enabled) return

  const now = new Date()
  const today = dateKey(now)
  if (r.lastNotifyDate === today) return
  const hhmm = pad(now.getHours()) + ':' + pad(now.getMinutes())
  if (hhmm < DEFAULT_REMIND_TIME) return

  const pending = store.getPendingTaskCount()
  if (pending <= 0) return

  r.lastNotifyDate = today
  store.saveReminder(r)

  const content = '今日还有 ' + pending + ' 项任务未完成，快来打卡吧～'
  // 不使用 plus.push.createMessage：打包未勾选 Push 模块时 5+ Runtime 会弹出
  // "打包时未添加push模块" 原生提示框，而本地提醒无需引入三方推送 SDK
  if (isHomePage()) {
    uni.$emit('reminderTriggered')
  } else {
    uni.showToast({ title: content, icon: 'none', duration: 3000 })
  }
}

module.exports = {
  getHomeNotice: getHomeNotice,
  checkAndNotify: checkAndNotify,
}
