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
  if (typeof plus !== 'undefined' && plus.push && plus.push.createMessage) {
    try {
      plus.push.createMessage(content, '', { title: '赫赫打卡提醒' })
    } catch (e) {}
  }
}

module.exports = {
  getHomeNotice: getHomeNotice,
  checkAndNotify: checkAndNotify,
}
