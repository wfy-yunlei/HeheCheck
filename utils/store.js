// 赫赫打卡 - 本地数据存储与业务逻辑

const INIT_KEY = 'starcheck_init'
const TASK_KEY = 'starcheck_tasks'
const REWARD_KEY = 'starcheck_rewards'
const STAR_KEY = 'starcheck_stars'
const RECORD_KEY = 'starcheck_records'
const STAT_KEY = 'starcheck_stats'
const TASKSTAT_KEY = 'starcheck_taskstats'
const PROFILE_KEY = 'starcheck_profile'
const THEME_KEY = 'starcheck_theme'
const PARENT_KEY = 'starcheck_parent'
const REMINDER_KEY = 'starcheck_reminder'
const BADGE_REWARD_KEY = 'starcheck_badgerewards'
const BADGE_REWARD_NOTICE_KEY = 'starcheck_badgereward_notice'
const CHEST_KEY = 'starcheck_chests'
const BADGE_SHOWCASE_KEY = 'starcheck_badgeshowcase'
const BADGE_SHOWCASE_MAX = 6

// 成就宝箱：按已解锁成就数量解锁，每档只能开启一次（单档最多 15 颗星）
const CHEST_DEFS = [
  { id: 'chest1', name: '小木箱', desc: '解锁 2 枚成就', required: 2, stars: 2, icon: '🧰' },
  { id: 'chest2', name: '星光宝箱', desc: '解锁 4 枚成就', required: 4, stars: 3, icon: '🎁' },
  { id: 'chest3', name: '糖果宝箱', desc: '解锁 6 枚成就', required: 6, stars: 4, icon: '🍬' },
  { id: 'chest4', name: '玩具宝箱', desc: '解锁 8 枚成就', required: 8, stars: 5, icon: '🧸' },
  { id: 'chest5', name: '彩虹宝箱', desc: '解锁 11 枚成就', required: 11, stars: 6, icon: '🌈' },
  { id: 'chest6', name: '白银宝箱', desc: '解锁 14 枚成就', required: 14, stars: 7, icon: '🥈' },
  { id: 'chest7', name: '宝石宝箱', desc: '解锁 18 枚成就', required: 18, stars: 8, icon: '💠' },
  { id: 'chest8', name: '水晶宝箱', desc: '解锁 22 枚成就', required: 22, stars: 10, icon: '💎' },
  { id: 'chest9', name: '魔法宝箱', desc: '解锁 26 枚成就', required: 26, stars: 11, icon: '🪄' },
  { id: 'chest10', name: '黄金宝箱', desc: '解锁 30 枚成就', required: 30, stars: 12, icon: '🏆' },
  { id: 'chest11', name: '钻石宝箱', desc: '解锁 34 枚成就', required: 34, stars: 14, icon: '💫' },
  { id: 'chest12', name: '皇冠宝箱', desc: '解锁 38 枚成就', required: 38, stars: 15, icon: '👑' },
]

// 成就难度对应的星星奖励（1～5 颗，越多越难）
const BADGE_REWARD_MIN = 1
const BADGE_REWARD_MAX = 5

const BADGE_DEFS = [
  // 坚持：从连续 1 天开始，密集里程碑带来及时鼓励
  { id: 'streak1', icon: '✨', name: '打卡启程', desc: '连续打卡 1 天', days: 1, reward: 1, category: '坚持' },
  { id: 'streak2', icon: '🌱', name: '小小嫩芽', desc: '连续打卡 2 天', days: 2, reward: 1, category: '坚持' },
  { id: 'streak3', icon: '🌿', name: '小树苗', desc: '连续打卡 3 天', days: 3, reward: 1, category: '坚持' },
  { id: 'streak5', icon: '🍀', name: '幸运草', desc: '连续打卡 5 天', days: 5, reward: 1, category: '坚持' },
  { id: 'streak7', icon: '⭐', name: '星星新星', desc: '连续打卡 7 天', days: 7, reward: 2, category: '坚持' },
  { id: 'streak10', icon: '🌟', name: '十天小冠军', desc: '连续打卡 10 天', days: 10, reward: 2, category: '坚持' },
  { id: 'streak14', icon: '🎯', name: '两周坚持', desc: '连续打卡 14 天', days: 14, reward: 3, category: '坚持' },
  { id: 'streak21', icon: '🏅', name: '坚持达人', desc: '连续打卡 21 天', days: 21, reward: 3, category: '坚持' },
  { id: 'streak30', icon: '👑', name: '打卡王者', desc: '连续打卡 30 天', days: 30, reward: 3, category: '坚持' },
  { id: 'streak60', icon: '💎', name: '闪耀恒心', desc: '连续打卡 60 天', days: 60, reward: 4, category: '坚持' },
  { id: 'streak100', icon: '🚀', name: '百日之星', desc: '连续打卡 100 天', days: 100, reward: 5, category: '坚持' },
  { id: 'streak180', icon: '🌌', name: '星河守望', desc: '连续打卡 180 天', days: 180, reward: 5, category: '坚持' },

  // 全勤
  { id: 'full1', icon: '🎉', name: '全勤初体验', desc: '完成 1 次今日全勤', full: 1, reward: 1, category: '全勤' },
  { id: 'full3', icon: '🎈', name: '全勤小先锋', desc: '完成 3 次今日全勤', full: 3, reward: 1, category: '全勤' },
  { id: 'full5', icon: '🎀', name: '全勤小标兵', desc: '完成 5 次今日全勤', full: 5, reward: 2, category: '全勤' },
  { id: 'full10', icon: '🏆', name: '全勤小能手', desc: '完成 10 次今日全勤', full: 10, reward: 2, category: '全勤' },
  { id: 'full20', icon: '🥇', name: '全勤之星', desc: '完成 20 次今日全勤', full: 20, reward: 3, category: '全勤' },
  { id: 'full30', icon: '🎖️', name: '全勤模范生', desc: '完成 30 次今日全勤', full: 30, reward: 4, category: '全勤' },
  { id: 'full50', icon: '💫', name: '全勤榜样', desc: '完成 50 次今日全勤', full: 50, reward: 5, category: '全勤' },
  { id: 'full100', icon: '👑', name: '全勤传奇', desc: '完成 100 次今日全勤', full: 100, reward: 5, category: '全勤' },

  // 积累：星星总数
  { id: 'stars10', icon: '⭐', name: '初获星星', desc: '累计获得 10 颗星', totalStars: 10, reward: 1, category: '积累' },
  { id: 'stars50', icon: '🌟', name: '小小收藏家', desc: '累计获得 50 颗星', totalStars: 50, reward: 1, category: '积累' },
  { id: 'stars100', icon: '💰', name: '星星小富翁', desc: '累计获得 100 颗星', totalStars: 100, reward: 1, category: '积累' },
  { id: 'stars200', icon: '✨', name: '星星储蓄罐', desc: '累计获得 200 颗星', totalStars: 200, reward: 2, category: '积累' },
  { id: 'stars500', icon: '🌈', name: '星光满满', desc: '累计获得 500 颗星', totalStars: 500, reward: 3, category: '积累' },
  { id: 'stars1000', icon: '🏰', name: '星星城堡', desc: '累计获得 1000 颗星', totalStars: 1000, reward: 5, category: '积累' },
  { id: 'stars2000', icon: '🌠', name: '银河宝藏', desc: '累计获得 2000 颗星', totalStars: 2000, reward: 5, category: '积累' },

  // 积累：累计打卡天数
  { id: 'days1', icon: '🚩', name: '启程之日', desc: '累计打卡 1 天', checkinDays: 1, reward: 1, category: '积累' },
  { id: 'days3', icon: '📌', name: '稳步前行', desc: '累计打卡 3 天', checkinDays: 3, reward: 1, category: '积累' },
  { id: 'days7', icon: '📅', name: '一周相伴', desc: '累计打卡 7 天', checkinDays: 7, reward: 1, category: '积累' },
  { id: 'days15', icon: '🗓️', name: '半月同行', desc: '累计打卡 15 天', checkinDays: 15, reward: 2, category: '积累' },
  { id: 'days30', icon: '📆', name: '月度伙伴', desc: '累计打卡 30 天', checkinDays: 30, reward: 2, category: '积累' },
  { id: 'days60', icon: '🧭', name: '两月坚持', desc: '累计打卡 60 天', checkinDays: 60, reward: 3, category: '积累' },
  { id: 'days100', icon: '🌍', name: '百日旅程', desc: '累计打卡 100 天', checkinDays: 100, reward: 4, category: '积累' },
  { id: 'days200', icon: '🪐', name: '星途漫游', desc: '累计打卡 200 天', checkinDays: 200, reward: 5, category: '积累' },

  // 兑换
  { id: 'redeem1', icon: '🎁', name: '第一次兑换', desc: '兑换 1 次奖励', redeem: 1, reward: 1, category: '兑换' },
  { id: 'redeem3', icon: '🧸', name: '小小兑换家', desc: '兑换 3 次奖励', redeem: 3, reward: 1, category: '兑换' },
  { id: 'redeem5', icon: '🍬', name: '奖励收藏家', desc: '兑换 5 次奖励', redeem: 5, reward: 2, category: '兑换' },
  { id: 'redeem10', icon: '🛍️', name: '奖励达人', desc: '兑换 10 次奖励', redeem: 10, reward: 2, category: '兑换' },
  { id: 'redeem20', icon: '🛒', name: '兑换能手', desc: '兑换 20 次奖励', redeem: 20, reward: 3, category: '兑换' },
  { id: 'redeem30', icon: '🎊', name: '兑换大师', desc: '兑换 30 次奖励', redeem: 30, reward: 3, category: '兑换' },
  { id: 'redeem50', icon: '💎', name: '兑换之王', desc: '兑换 50 次奖励', redeem: 50, reward: 5, category: '兑换' },
]

const BADGE_CATEGORIES = ['坚持', '全勤', '积累', '兑换']

const defaultReminder = {
  enabled: true,
  lastNotifyDate: '',
}

const BACKUP_KEYS = [
  TASK_KEY, REWARD_KEY, STAR_KEY, RECORD_KEY,
  STAT_KEY, TASKSTAT_KEY, PROFILE_KEY, THEME_KEY, PARENT_KEY, REMINDER_KEY, BADGE_REWARD_KEY, CHEST_KEY, BADGE_SHOWCASE_KEY
]

const defaultProfile = {
  name: '赫赫宝宝',
  avatar: '🧒',
  avatarImage: '',
  signature: '坚持每一天，星星越攒越多',
}

const defaultTasks = [
  { id: 't1', name: '语文作业', icon: '📖', stars: 2, lastDone: '' },
  { id: 't2', name: '数学练习', icon: '➗', stars: 2, lastDone: '' },
  { id: 't3', name: '英语单词', icon: '🔤', stars: 2, lastDone: '' },
  { id: 't4', name: '课外阅读', icon: '📚', stars: 1, lastDone: '' },
  { id: 't5', name: '整理书包', icon: '🎒', stars: 1, lastDone: '' },
]

const defaultRewards = [
  { id: 'r1', name: '看动画片 30 分钟', icon: '📺', cost: 10 },
  { id: 'r2', name: '一个冰淇淋', icon: '🍦', cost: 15 },
  { id: 'r3', name: '玩游戏 20 分钟', icon: '🎮', cost: 20 },
  { id: 'r4', name: '周末去公园', icon: '🌳', cost: 30 },
  { id: 'r5', name: '买一本新绘本', icon: '📕', cost: 40 },
]

function pad(n) {
  return n < 10 ? '0' + n : '' + n
}

function dateKey(date) {
  const d = date || new Date()
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate())
}

function formatTime(ts) {
  const d = new Date(ts)
  return (d.getMonth() + 1) + '月' + d.getDate() + '日 ' + pad(d.getHours()) + ':' + pad(d.getMinutes())
}

function read(key, fallback) {
  try {
    const v = uni.getStorageSync(key)
    if (v === '' || v === undefined || v === null) return fallback
    return v
  } catch (e) {
    return fallback
  }
}

function write(key, value) {
  try {
    uni.setStorageSync(key, value)
  } catch (e) {}
}

function init() {
  if (!read(INIT_KEY, false)) {
    write(TASK_KEY, defaultTasks)
    write(REWARD_KEY, defaultRewards)
    write(STAR_KEY, 0)
    write(RECORD_KEY, [])
    write(STAT_KEY, { dates: [], totalEarned: 0, redeemCount: 0, fullDates: [] })
    write(TASKSTAT_KEY, {})
    write(PROFILE_KEY, defaultProfile)
    write(REMINDER_KEY, defaultReminder)
    write(BADGE_REWARD_KEY, {})
    write(CHEST_KEY, {})
    write(BADGE_SHOWCASE_KEY, [])
    write(INIT_KEY, true)
  }
}

function getTasks() {
  init()
  return read(TASK_KEY, [])
}

function saveTasks(list) {
  write(TASK_KEY, list)
}

function getRewards() {
  init()
  return read(REWARD_KEY, [])
}

function saveRewards(list) {
  write(REWARD_KEY, list)
}

function getStars() {
  init()
  return read(STAR_KEY, 0)
}

function getRecords() {
  init()
  return read(RECORD_KEY, [])
}

function getStat() {
  init()
  return read(STAT_KEY, { dates: [], totalEarned: 0, redeemCount: 0 })
}

function getProfile() {
  init()
  const p = read(PROFILE_KEY, null)
  return Object.assign({}, defaultProfile, p || {})
}

function saveProfile(profile) {
  write(PROFILE_KEY, Object.assign({}, defaultProfile, profile || {}))
}

function getDailyStats(days) {
  const n = days || 7
  const map = {}
  const today = new Date()
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(today)
    d.setDate(d.getDate() - i)
    const k = dateKey(d)
    map[k] = { date: k, earned: 0, spent: 0, count: 0 }
  }
  getRecords().forEach(function (r) {
    if (!r || !r.ts) return
    const k = dateKey(new Date(r.ts))
    if (!map[k]) return
    if (r.type === 'checkin' || r.type === 'bonus' || r.type === 'badge' || r.type === 'chest') {
      map[k].earned += r.stars
      if (r.type === 'checkin') map[k].count += 1
    } else if (r.type === 'redeem') {
      map[k].spent += r.stars
    }
  })
  return Object.keys(map).sort().map(function (k) {
    return map[k]
  })
}

function addRecord(record) {
  const now = Date.now()
  const ts = record.ts || now
  const list = getRecords()
  list.unshift(Object.assign({}, record, {
    id: 'rec_' + now + '_' + Math.random().toString(36).slice(2, 6),
    ts: ts,
    timeStr: record.timeStr || formatTime(ts),
  }))
  write(RECORD_KEY, list.slice(0, 200))
}

function addStars(n) {
  write(STAR_KEY, getStars() + n)
}

function isDoneToday(task) {
  return task.lastDone === dateKey()
}

function streakFromDates(dates) {
  const set = {}
  dates.forEach(function (d) {
    set[d] = true
  })
  const d = new Date()
  if (!set[dateKey(d)]) d.setDate(d.getDate() - 1)
  let streak = 0
  while (set[dateKey(d)]) {
    streak++
    d.setDate(d.getDate() - 1)
  }
  return streak
}

function decorateTasks() {
  const taskStat = read(TASKSTAT_KEY, {})
  return getTasks().map(function (t) {
    const s = taskStat[t.id] || { dates: [], totalEarned: 0 }
    return Object.assign({}, t, {
      doneToday: isDoneToday(t),
      streak: streakFromDates(s.dates),
      totalEarned: s.totalEarned,
    })
  })
}

function decorateRewards() {
  const stars = getStars()
  return getRewards().map(function (r) {
    return Object.assign({}, r, { canRedeem: stars >= r.cost })
  })
}

function checkIn(id) {
  const tasks = getTasks()
  let target = null
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id === id) {
      target = tasks[i]
      break
    }
  }
  if (!target) return { ok: false, msg: '任务不存在' }
  if (target.lastDone === dateKey()) return { ok: false, msg: '今天已经打过卡啦' }

  const beforeBadges = calcBadges()
  target.lastDone = dateKey()
  saveTasks(tasks)
  addStars(target.stars)
  addRecord({ type: 'checkin', refId: id, title: '完成「' + target.name + '」', stars: target.stars })

  const stat = getStat()
  stat.totalEarned += target.stars
  if (stat.dates.indexOf(dateKey()) < 0) stat.dates.push(dateKey())
  write(STAT_KEY, stat)

  const taskStat = read(TASKSTAT_KEY, {})
  if (!taskStat[id]) taskStat[id] = { dates: [], totalEarned: 0 }
  taskStat[id].totalEarned += target.stars
  if (taskStat[id].dates.indexOf(dateKey()) < 0) taskStat[id].dates.push(dateKey())
  write(TASKSTAT_KEY, taskStat)

  const fullBonus = grantFullBonusIfNeeded(dateKey())
  const newBadges = diffNewBadges(beforeBadges)
  const badgeReward = grantBadgeRewards(newBadges)

  return { ok: true, stars: target.stars, fullBonus: fullBonus, newBadges: newBadges, badgeStars: badgeReward.totalStars }
}

function redeem(id) {
  const rewards = getRewards()
  let target = null
  for (let i = 0; i < rewards.length; i++) {
    if (rewards[i].id === id) {
      target = rewards[i]
      break
    }
  }
  if (!target) return { ok: false, msg: '奖励不存在' }

  const stars = getStars()
  if (stars < target.cost) return { ok: false, msg: '星星还不够哦' }

  const beforeBadges = calcBadges()
  write(STAR_KEY, stars - target.cost)
  addRecord({ type: 'redeem', refId: id, title: '兑换「' + target.name + '」', stars: target.cost })

  const stat = getStat()
  stat.redeemCount += 1
  write(STAT_KEY, stat)

  const newBadges = diffNewBadges(beforeBadges)
  const badgeReward = grantBadgeRewards(newBadges)
  return { ok: true, name: target.name, cost: target.cost, newBadges: newBadges, badgeStars: badgeReward.totalStars }
}

function calcStreak() {
  return streakFromDates(getStat().dates)
}

// 家长密码：纯本地存储，用于防止孩子误改规则或清空数据
function hasParentPin() {
  const p = read(PARENT_KEY, null)
  return !!(p && /^\d{4}$/.test(String(p.pin || '')))
}

function verifyParentPin(pin) {
  const p = read(PARENT_KEY, null)
  return !!(p && String(p.pin) === String(pin))
}

function setParentPin(pin) {
  write(PARENT_KEY, { pin: String(pin) })
}

function clearParentPin() {
  write(PARENT_KEY, '')
}

function hasCheckinOn(records, date, refId) {
  for (let i = 0; i < records.length; i++) {
    const r = records[i]
    if (!r || r.type !== 'checkin' || !r.ts) continue
    if (refId && r.refId !== refId) continue
    if ((r.date || dateKey(new Date(r.ts))) === date) return true
  }
  return false
}

function canUndo(r) {
  if (!r || !r.ts) return false
  if (r.type !== 'checkin' && r.type !== 'redeem') return false
  return (r.date || dateKey(new Date(r.ts))) === dateKey()
}

function undoRecord(id) {
  const list = getRecords()
  let idx = -1
  for (let i = 0; i < list.length; i++) {
    if (list[i].id === id) {
      idx = i
      break
    }
  }
  if (idx < 0) return { ok: false, msg: '记录不存在' }
  const r = list[idx]
  if (!canUndo(r)) return { ok: false, msg: '只能撤销今天的记录' }
  if (!r.refId) return { ok: false, msg: '该记录暂不支持撤销' }

  list.splice(idx, 1)
  write(RECORD_KEY, list)

  const today = dateKey()
  if (r.type === 'checkin') {
    const tasks = getTasks()
    for (let i = 0; i < tasks.length; i++) {
      if (tasks[i].id === r.refId) {
        tasks[i].lastDone = ''
        saveTasks(tasks)
        break
      }
    }
    addStars(-r.stars)

    const stat = getStat()
    stat.totalEarned = Math.max(0, stat.totalEarned - r.stars)
    if (!hasCheckinOn(list, today)) {
      stat.dates = stat.dates.filter(function (d) { return d !== today })
    }
    write(STAT_KEY, stat)

    const taskStat = read(TASKSTAT_KEY, {})
    if (taskStat[r.refId]) {
      taskStat[r.refId].totalEarned = Math.max(0, taskStat[r.refId].totalEarned - r.stars)
      if (!hasCheckinOn(list, today, r.refId)) {
        taskStat[r.refId].dates = taskStat[r.refId].dates.filter(function (d) { return d !== today })
      }
      write(TASKSTAT_KEY, taskStat)
    }
    revokeFullBonusIfNeeded(today)
  } else if (r.type === 'redeem') {
    addStars(r.stars)
    const stat = getStat()
    stat.redeemCount = Math.max(0, stat.redeemCount - 1)
    write(STAT_KEY, stat)
  }

  return { ok: true, type: r.type }
}

function recentDates(days, includeToday) {
  const n = days || 7
  const end = includeToday ? 0 : 1
  const result = []
  const today = new Date()
  for (let i = n; i >= end; i--) {
    const d = new Date(today)
    d.setDate(d.getDate() - i)
    result.push(dateKey(d))
  }
  return result
}

function isTaskDoneOn(taskId, date) {
  const taskStat = read(TASKSTAT_KEY, {})
  const s = taskStat[taskId]
  return !!(s && s.dates && s.dates.indexOf(date) >= 0)
}

function getMakeupTasks(date) {
  if (!date || recentDates(7, false).indexOf(date) < 0) return []
  return getTasks().map(function (t) {
    return Object.assign({}, t, { doneOnDate: isTaskDoneOn(t.id, date) })
  })
}

function makeupCheckIn(id, date) {
  if (!date || recentDates(7, false).indexOf(date) < 0) {
    return { ok: false, msg: '只能补最近 7 天的卡' }
  }
  const tasks = getTasks()
  let target = null
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id === id) {
      target = tasks[i]
      break
    }
  }
  if (!target) return { ok: false, msg: '任务不存在' }
  if (isTaskDoneOn(id, date)) return { ok: false, msg: '这天已经打过卡啦' }

  const parts = date.split('-')
  const ts = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]), 20, 0, 0).getTime()

  const beforeBadges = calcBadges()
  addStars(target.stars)
  addRecord({
    type: 'checkin',
    refId: id,
    date: date,
    makeup: true,
    ts: ts,
    timeStr: formatTime(ts),
    title: '补打卡「' + target.name + '」',
    stars: target.stars,
  })

  const stat = getStat()
  stat.totalEarned += target.stars
  if (stat.dates.indexOf(date) < 0) stat.dates.push(date)
  write(STAT_KEY, stat)

  const taskStat = read(TASKSTAT_KEY, {})
  if (!taskStat[id]) taskStat[id] = { dates: [], totalEarned: 0 }
  taskStat[id].totalEarned += target.stars
  if (taskStat[id].dates.indexOf(date) < 0) taskStat[id].dates.push(date)
  write(TASKSTAT_KEY, taskStat)

  const fullBonus = grantFullBonusIfNeeded(date)
  const newBadges = diffNewBadges(beforeBadges)
  const badgeReward = grantBadgeRewards(newBadges)
  return { ok: true, stars: target.stars, date: date, fullBonus: fullBonus, newBadges: newBadges, badgeStars: badgeReward.totalStars }
}

function dayDiff(a, b) {
  const pa = a.split('-')
  const pb = b.split('-')
  const ta = Date.UTC(Number(pa[0]), Number(pa[1]) - 1, Number(pa[2]))
  const tb = Date.UTC(Number(pb[0]), Number(pb[1]) - 1, Number(pb[2]))
  return Math.round((tb - ta) / 86400000)
}

function recordDate(r) {
  return r.date || dateKey(new Date(r.ts))
}

function tasksAllDoneOn(date) {
  const tasks = getTasks()
  if (!tasks.length) return false
  for (let i = 0; i < tasks.length; i++) {
    if (!isTaskDoneOn(tasks[i].id, date)) return false
  }
  return true
}

function fullDatesList() {
  const stat = getStat()
  if (Array.isArray(stat.fullDates)) return stat.fullDates
  // 兼容旧版：从历史全勤奖励记录迁移
  const dates = []
  getRecords().forEach(function (r) {
    if (r && r.type === 'bonus' && r.date && dates.indexOf(r.date) < 0) dates.push(r.date)
  })
  return dates
}

function getFullDays() {
  return fullDatesList().length
}

function grantFullBonusIfNeeded(date) {
  if (!tasksAllDoneOn(date)) return false
  const stat = getStat()
  const dates = fullDatesList()
  if (dates.indexOf(date) >= 0) return false
  dates.push(date)
  stat.fullDates = dates
  write(STAT_KEY, stat)
  return true
}

function revokeFullBonusIfNeeded(date) {
  if (tasksAllDoneOn(date)) return
  const stat = getStat()
  const dates = fullDatesList()
  if (dates.indexOf(date) < 0) return
  stat.fullDates = dates.filter(function (d) { return d !== date })
  write(STAT_KEY, stat)
}

function calcBadges() {
  const set = {}
  getStat().dates.forEach(function (d) {
    set[d] = true
  })
  const sorted = Object.keys(set).sort()
  let run = 0
  let prev = ''
  const streakUnlock = {}
  for (let i = 0; i < sorted.length; i++) {
    const d = sorted[i]
    run = (prev && dayDiff(prev, d) === 1) ? run + 1 : 1
    prev = d
    BADGE_DEFS.forEach(function (def) {
      if (def.days && run >= def.days && streakUnlock[def.id] === undefined) {
        streakUnlock[def.id] = d
      }
    })
  }
  const stat = getStat()
  const awarded = read(BADGE_REWARD_KEY, {})
  const ctx = {
    fullCount: fullDatesList().length,
    totalEarned: stat.totalEarned || 0,
    checkinDays: sorted.length,
    redeemCount: stat.redeemCount || 0,
  }
  return BADGE_DEFS.map(function (def) {
    let unlockedAt = ''
    if (def.days) unlockedAt = streakUnlock[def.id] || ''
    else if (def.full) unlockedAt = ctx.fullCount >= def.full ? '已达成' : ''
    else if (def.totalStars) unlockedAt = ctx.totalEarned >= def.totalStars ? '已达成' : ''
    else if (def.checkinDays) unlockedAt = ctx.checkinDays >= def.checkinDays ? '已达成' : ''
    else if (def.redeem) unlockedAt = ctx.redeemCount >= def.redeem ? '已达成' : ''
    return Object.assign({}, def, {
      reward: badgeRewardStars(def.reward),
      rewarded: !!awarded[def.id],
      unlocked: !!unlockedAt,
      unlockedAt: unlockedAt || '',
    })
  })
}

function badgeRewardStars(value) {
  const n = Number(value) || BADGE_REWARD_MIN
  return Math.min(BADGE_REWARD_MAX, Math.max(BADGE_REWARD_MIN, n))
}

function getBadgeCategories() {
  return BADGE_CATEGORIES.slice()
}

function getBadgeShowcase() {
  init()
  const unlocked = {}
  calcBadges().forEach(function (b) {
    if (b.unlocked) unlocked[b.id] = true
  })
  const saved = read(BADGE_SHOWCASE_KEY, [])
  if (!Array.isArray(saved)) return []
  return saved.filter(function (id, index) {
    return unlocked[id] && saved.indexOf(id) === index
  }).slice(0, BADGE_SHOWCASE_MAX)
}

function saveBadgeShowcase(ids) {
  if (!Array.isArray(ids)) {
    write(BADGE_SHOWCASE_KEY, [])
    return
  }
  const unlocked = {}
  calcBadges().forEach(function (b) {
    if (b.unlocked) unlocked[b.id] = true
  })
  const clean = ids.filter(function (id, index) {
    return unlocked[id] && ids.indexOf(id) === index
  }).slice(0, BADGE_SHOWCASE_MAX)
  write(BADGE_SHOWCASE_KEY, clean)
}

function diffNewBadges(before) {
  return calcBadges().filter(function (b) {
    if (!b.unlocked) return false
    for (let i = 0; i < before.length; i++) {
      if (before[i].id === b.id && before[i].unlocked) return false
    }
    return true
  })
}

// 成就首次解锁时按难度发放 1～5 颗星星，并记录发放状态避免重复领取
function grantBadgeRewards(badges) {
  if (!badges || !badges.length) return { totalStars: 0, granted: [] }
  const awarded = read(BADGE_REWARD_KEY, {})
  const granted = []
  let totalStars = 0
  badges.forEach(function (b) {
    if (!b || awarded[b.id]) return
    const stars = badgeRewardStars(b.reward)
    awarded[b.id] = { stars: stars, ts: Date.now() }
    totalStars += stars
    addRecord({ type: 'badge', refId: b.id, title: '成就解锁「' + b.name + '」', stars: stars })
    granted.push(Object.assign({}, b, { reward: stars, rewarded: true }))
  })
  if (totalStars > 0) {
    write(BADGE_REWARD_KEY, awarded)
    addStars(totalStars)
    const stat = getStat()
    stat.totalEarned = (stat.totalEarned || 0) + totalStars
    write(STAT_KEY, stat)
  }
  return { totalStars: totalStars, granted: granted }
}

// 升级后一次性补发历史已解锁成就的星星奖励
function grantPendingBadgeRewards() {
  init()
  const pending = calcBadges().filter(function (b) {
    return b.unlocked && !b.rewarded
  })
  const res = grantBadgeRewards(pending)
  if (res.totalStars > 0) {
    write(BADGE_REWARD_NOTICE_KEY, { count: res.granted.length, stars: res.totalStars })
  }
  return res
}

function consumeBadgeRewardNotice() {
  const notice = read(BADGE_REWARD_NOTICE_KEY, null)
  if (notice) write(BADGE_REWARD_NOTICE_KEY, '')
  return notice
}

function getChests() {
  init()
  const unlockedBadges = calcBadges().filter(function (b) {
    return b.unlocked
  }).length
  const opened = read(CHEST_KEY, {})
  return {
    unlockedBadges: unlockedBadges,
    list: CHEST_DEFS.map(function (c) {
      const record = opened[c.id]
      const isOpened = !!(record && record.opened)
      const unlocked = unlockedBadges >= c.required
      return Object.assign({}, c, {
        unlocked: unlocked,
        opened: isOpened,
        canOpen: unlocked && !isOpened,
        progress: Math.min(c.required, unlockedBadges)
      })
    })
  }
}

function openChest(id) {
  init()
  let target = null
  for (let i = 0; i < CHEST_DEFS.length; i++) {
    if (CHEST_DEFS[i].id === id) {
      target = CHEST_DEFS[i]
      break
    }
  }
  if (!target) return { ok: false, msg: '宝箱不存在' }
  const unlockedBadges = calcBadges().filter(function (b) {
    return b.unlocked
  }).length
  if (unlockedBadges < target.required) return { ok: false, msg: '还需解锁更多成就' }

  const opened = read(CHEST_KEY, {})
  if (opened[id] && opened[id].opened) return { ok: false, msg: '这个宝箱已经开启过啦' }
  opened[id] = { opened: true, ts: Date.now() }
  write(CHEST_KEY, opened)
  addStars(target.stars)
  addRecord({ type: 'chest', refId: id, title: '开启宝箱「' + target.name + '」', stars: target.stars })
  const stat = getStat()
  stat.totalEarned = (stat.totalEarned || 0) + target.stars
  write(STAT_KEY, stat)
  return { ok: true, id: id, name: target.name, stars: target.stars }
}

function getReminder() {
  init()
  const r = read(REMINDER_KEY, null)
  // 旧版包含时间/星期配置，升级时统一迁移为默认开启
  if (r && (r.time !== undefined || r.days !== undefined)) {
    const migrated = { enabled: true, lastNotifyDate: r.lastNotifyDate || '' }
    write(REMINDER_KEY, migrated)
    return migrated
  }
  return {
    enabled: r && r.enabled !== undefined ? !!r.enabled : defaultReminder.enabled,
    lastNotifyDate: (r && r.lastNotifyDate) || '',
  }
}

function saveReminder(r) {
  write(REMINDER_KEY, Object.assign({}, defaultReminder, r || {}))
}

function getPendingTaskCount() {
  const tasks = decorateTasks()
  let n = 0
  tasks.forEach(function (t) {
    if (!t.doneToday) n++
  })
  return n
}

const B64_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'

// 家长密码为 ASCII 数字，此处做轻量 base64 编解码，避免依赖各端 btoa/atob
function base64Encode(str) {
  let out = ''
  for (let i = 0; i < str.length; i += 3) {
    const c1 = str.charCodeAt(i)
    const c2 = i + 1 < str.length ? str.charCodeAt(i + 1) : -1
    const c3 = i + 2 < str.length ? str.charCodeAt(i + 2) : -1
    out += B64_CHARS.charAt(c1 >> 2)
    out += B64_CHARS.charAt(((c1 & 3) << 4) | (c2 < 0 ? 0 : c2 >> 4))
    out += c2 < 0 ? '=' : B64_CHARS.charAt(((c2 & 15) << 2) | (c3 < 0 ? 0 : c3 >> 6))
    out += c3 < 0 ? '=' : B64_CHARS.charAt(c3 & 63)
  }
  return out
}

function base64Decode(str) {
  let out = ''
  for (let i = 0; i < str.length; i += 4) {
    const e1 = B64_CHARS.indexOf(str.charAt(i))
    const e2 = B64_CHARS.indexOf(str.charAt(i + 1))
    const e3 = str.charAt(i + 2) === '=' ? -1 : B64_CHARS.indexOf(str.charAt(i + 2))
    const e4 = str.charAt(i + 3) === '=' ? -1 : B64_CHARS.indexOf(str.charAt(i + 3))
    if (e1 < 0 || e2 < 0) return ''
    out += String.fromCharCode((e1 << 2) | (e2 >> 4))
    if (e3 >= 0) out += String.fromCharCode(((e2 & 15) << 4) | (e3 >> 2))
    if (e4 >= 0) out += String.fromCharCode(((e3 & 3) << 6) | e4)
  }
  return out
}

function exportData() {
  init()
  const data = {}
  BACKUP_KEYS.forEach(function (k) {
    data[k] = read(k, null)
  })
  const parent = data[PARENT_KEY]
  if (parent && parent.pin) {
    data[PARENT_KEY] = {
      encoding: 'base64',
      pin: base64Encode(String(parent.pin)),
    }
  }
  return {
    app: 'starcheck',
    version: 1,
    exportedAt: new Date().toISOString(),
    data: data,
  }
}

function importData(input) {
  let payload = input
  if (typeof input === 'string') {
    try {
      payload = JSON.parse(input)
    } catch (e) {
      return { ok: false, msg: '备份内容不是有效的 JSON' }
    }
  }
  if (!payload || payload.app !== 'starcheck' || !payload.data || typeof payload.data !== 'object') {
    return { ok: false, msg: '备份文件格式不正确' }
  }
  const d = payload.data
  if (!Array.isArray(d[TASK_KEY]) || !Array.isArray(d[REWARD_KEY]) ||
      !Array.isArray(d[RECORD_KEY]) || typeof d[STAR_KEY] !== 'number') {
    return { ok: false, msg: '备份数据不完整' }
  }
  BACKUP_KEYS.forEach(function (k) {
    if (d[k] === undefined || d[k] === null) return
    if (k === PARENT_KEY && d[k].encoding === 'base64' && typeof d[k].pin === 'string') {
      write(k, { pin: base64Decode(d[k].pin) })
    } else {
      write(k, d[k])
    }
  })
  if (d[BADGE_REWARD_KEY] === undefined || d[BADGE_REWARD_KEY] === null) {
    write(BADGE_REWARD_KEY, {})
  }
  if (d[CHEST_KEY] === undefined || d[CHEST_KEY] === null) {
    write(CHEST_KEY, {})
  }
  if (d[BADGE_SHOWCASE_KEY] === undefined || d[BADGE_SHOWCASE_KEY] === null) {
    write(BADGE_SHOWCASE_KEY, [])
  }
  write(INIT_KEY, true)
  return { ok: true }
}

function resetAll(options) {
  write(INIT_KEY, false)
  init()
  write(BADGE_REWARD_NOTICE_KEY, '')
  if (options && options.clearParent) clearParentPin()
}

module.exports = {
  getTasks: getTasks,
  saveTasks: saveTasks,
  getRewards: getRewards,
  saveRewards: saveRewards,
  getStars: getStars,
  getRecords: getRecords,
  getStat: getStat,
  getProfile: getProfile,
  saveProfile: saveProfile,
  getDailyStats: getDailyStats,
  decorateTasks: decorateTasks,
  decorateRewards: decorateRewards,
  checkIn: checkIn,
  redeem: redeem,
  calcStreak: calcStreak,
  hasParentPin: hasParentPin,
  verifyParentPin: verifyParentPin,
  setParentPin: setParentPin,
  clearParentPin: clearParentPin,
  canUndo: canUndo,
  undoRecord: undoRecord,
  recentDates: recentDates,
  getMakeupTasks: getMakeupTasks,
  makeupCheckIn: makeupCheckIn,
  calcBadges: calcBadges,
  getBadgeCategories: getBadgeCategories,
  getBadgeShowcase: getBadgeShowcase,
  saveBadgeShowcase: saveBadgeShowcase,
  getFullDays: getFullDays,
  getChests: getChests,
  openChest: openChest,
  grantPendingBadgeRewards: grantPendingBadgeRewards,
  consumeBadgeRewardNotice: consumeBadgeRewardNotice,
  getReminder: getReminder,
  saveReminder: saveReminder,
  getPendingTaskCount: getPendingTaskCount,
  exportData: exportData,
  importData: importData,
  resetAll: resetAll,
}
