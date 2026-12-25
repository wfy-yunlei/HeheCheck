<template>
  <view class="root">
  <view class="notice-stack" :style="themeStyle">
    <view v-for="item in notices" :key="item.id" class="notice-item" @tap="removeNotice(item.id)">
      <view class="notice-icon">{{item.icon}}</view>
      <view class="notice-main">
        <view class="notice-title">{{item.title}}</view>
        <view v-if="item.desc" class="notice-desc">{{item.desc}}</view>
      </view>
      <view class="notice-close">×</view>
    </view>
  </view>

  <view class="page" :style="themeStyle">
    <view v-if="reminderNotice" class="reminder-banner" @tap="dismissReminder">
      <view class="reminder-text">{{reminderNotice}}</view>
      <view class="reminder-close">知道了</view>
    </view>

    <view class="hero">
      <view class="hero-title">今天也要棒棒哒 ✨</view>
      <view class="hero-sub">完成作业，收集星星，兑换奖励</view>

      <view :class="['star-panel', panelCatching ? 'catching' : '']" @tap="goProfile">
        <view class="star-badge">⭐</view>
        <view class="star-text">
          <view :class="['star-num', numberBumping ? 'bumping' : '']">{{displayStars}}</view>
          <view class="star-label">我的星星</view>
        </view>
        <view class="star-link">明细 ›</view>
      </view>

      <view class="progress-block">
        <view class="progress-head">
          <text>今日进度</text>
          <text>{{doneCount}} / {{tasks.length}}</text>
        </view>
        <view class="progress-track">
          <view class="progress-fill" :style="{ width: percent + '%' }"></view>
        </view>
      </view>
    </view>

    <view class="section">
      <view class="section-head">
        <view class="section-title">📝 今日作业</view>
        <view class="section-actions">
          <view class="section-action" @tap="openMakeup">补卡 ›</view>
          <view class="section-action" @tap="goTasks">管理任务 ›</view>
        </view>
      </view>

      <view class="task-list">
        <view :class="['task-item', 'card', item.doneToday ? 'is-done' : '']" v-for="item in tasks" :key="item.id">
          <view class="task-icon">{{item.icon}}</view>
          <view class="task-main">
            <view class="task-name">{{item.name}}</view>
            <view class="task-sub">完成可得 <text class="star-word">⭐ {{item.stars}}</text></view>
          </view>
          <view :id="'check-' + item.id" :class="['check-btn', item.doneToday ? 'checked' : '']" :data-id="item.id" @tap="onCheck">
            {{item.doneToday ? '✓ 已完成' : '打卡'}}
          </view>
        </view>
      </view>

      <view v-if="tasks.length === 0" class="empty card">还没有作业任务，快去添加吧～</view>
    </view>

    <view class="reward-entry card" @tap="goRewards">
      <view class="reward-entry-icon">🎁</view>
      <view class="reward-entry-main">
        <view class="reward-entry-title">星星兑换奖励</view>
        <view class="reward-entry-sub">攒够星星，换取心仪的小礼物</view>
      </view>
      <view class="reward-entry-arrow">›</view>
    </view>

    <view class="footer-tip">每完成一项作业，就能获得对应星星 ⭐</view>
  </view>

  <view v-if="flyingStars.length || burst" class="star-fly-layer">
    <view v-if="burst" class="fly-burst" :style="{ left: burst.x + 'px', top: burst.y + 'px' }"></view>
    <view
      v-for="item in flyingStars"
      :key="item.id"
      :class="['fly-particle', 'fly-' + item.kind]"
      :style="{ left: item.x + 'px', top: item.y + 'px', transform: 'translate(' + item.dx + 'px, ' + item.dy + 'px) scale(' + item.scale + ') rotate(' + item.rotate + 'deg)', opacity: item.opacity }"
    >{{item.glyph}}</view>
  </view>

  <fireworks ref="fireworks" />

  <view v-if="showMakeup" class="mask" :style="themeStyle" @tap="closeMakeup">
    <view class="modal" @tap.stop="noop">
      <view class="modal-title">补打卡</view>
      <scroll-view class="modal-body" scroll-y>
        <view class="form-label">选择日期（最近 7 天）</view>
        <view class="date-list">
          <view :class="['date-item', selectedDate === item.date ? 'active' : '']" v-for="item in makeupDates" :key="item.date" :data-date="item.date" @tap="pickDate">{{item.label}}</view>
        </view>
        <view class="form-label makeup-task-label">选择要补的任务</view>
        <view class="makeup-task" v-for="item in makeupTasks" :key="item.id">
          <view class="makeup-icon">{{item.icon}}</view>
          <view class="makeup-main">
            <view class="makeup-name">{{item.name}}</view>
            <view class="makeup-sub">补卡可得 ⭐ {{item.stars}}</view>
          </view>
          <view :class="['makeup-btn', item.doneOnDate ? 'disabled' : '']" :data-id="item.id" @tap="onMakeup">{{item.doneOnDate ? '已打卡' : '补卡'}}</view>
        </view>
        <view v-if="makeupTasks.length === 0" class="empty">还没有任务，先去添加吧～</view>
      </scroll-view>
      <view class="modal-actions">
        <view class="btn btn-ghost" @tap="closeMakeup">关闭</view>
      </view>
    </view>
  </view>

  <view v-if="showConfirm" class="mask center" :style="themeStyle" @tap="cancelConfirm">
    <view class="confirm-modal" @tap.stop="noop">
      <view class="confirm-head">
        <view v-if="confirmInfo.emoji" class="confirm-emoji">{{confirmInfo.emoji}}</view>
        <view class="confirm-title">{{confirmInfo.title}}</view>
      </view>
      <view class="confirm-body">
        <view class="confirm-content">{{confirmInfo.content}}</view>
        <view class="modal-actions">
          <view class="btn btn-ghost" @tap="cancelConfirm">{{confirmInfo.cancelText || '取消'}}</view>
          <view class="btn btn-primary" @tap="confirmAction">{{confirmInfo.confirmText}}</view>
        </view>
      </view>
    </view>
  </view>

  <parent-gate ref="gate" :visible="gateVisible" :themeStyle="themeStyle" @update:visible="onGateVisible" @changed="refresh" />
  </view>
</template>

<script>
import store from '@/utils/store'
import theme from '@/utils/theme'
import reminder from '@/utils/reminder'
import themeMixin from '@/utils/theme-mixin'
import ParentGate from '@/components/parent-gate/parent-gate.vue'
import Fireworks from '@/components/fireworks/fireworks.vue'

function buildMakeupDates() {
  const yKey = store.recentDates(1, false)[0]
  const week = ['日', '一', '二', '三', '四', '五', '六']
  return store.recentDates(7, false).map(function (k) {
    const parts = k.split('-')
    const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]))
    const label = (k === yKey ? '昨天 ' : '') + Number(parts[1]) + '/' + Number(parts[2]) + ' 周' + week[d.getDay()]
    return { date: k, label: label }
  })
}

export default {
  components: { ParentGate, Fireworks },
  mixins: [themeMixin],
  data() {
    return {
      gateVisible: false,
      stars: 0,
      displayStars: 0,
      numberBumping: false,
      panelCatching: false,
      flyingStars: [],
      burst: null,
      notices: [],
      tasks: [],
      doneCount: 0,
      percent: 0,
      showConfirm: false,
      confirmInfo: { title: '', content: '', confirmText: '确定打卡', cancelText: '再想想', emoji: '🌟' },
      showMakeup: false,
      makeupDates: [],
      selectedDate: '',
      makeupTasks: [],
      reminderNotice: '',
      noticeDismissed: false
    }
  },
  onShow() {
    this.refresh()
  },
  onUnload() {
    if (this.$refs.fireworks) this.$refs.fireworks.stop()
    if (this._starAnimTimer) clearInterval(this._starAnimTimer)
  },
  methods: {
    refresh(options) {
      this.themeStyle = theme.getThemeStyle()
      theme.applySystemTheme()
      const tasks = store.decorateTasks()
      let doneCount = 0
      tasks.forEach(function (t) {
        if (t.doneToday) doneCount++
      })
      const newStars = store.getStars()
      const prevStars = this.stars
      this.stars = newStars
      if (!this._starInit) {
        this.displayStars = newStars
        this._starInit = true
      } else if (!(options && options.deferStars) && prevStars !== newStars) {
        this.animateStarsTo(newStars)
      }
      this.tasks = tasks
      this.doneCount = doneCount
      this.percent = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0
      this.reminderNotice = this.noticeDismissed ? '' : reminder.getHomeNotice()
    },
    noop() {},
    dismissReminder() {
      this.noticeDismissed = true
      this.reminderNotice = ''
    },
    animateStarsTo(target) {
      const self = this
      if (this._starAnimTimer) clearInterval(this._starAnimTimer)
      const from = this.displayStars
      if (from === target) return
      const steps = 10
      let step = 0
      this._starAnimTimer = setInterval(function () {
        step++
        const e = 1 - Math.pow(1 - step / steps, 3)
        self.displayStars = Math.round(from + (target - from) * e)
        if (step >= steps) {
          clearInterval(self._starAnimTimer)
          self._starAnimTimer = null
          self.displayStars = target
        }
      }, 45)
    },
    triggerNumberBump() {
      const self = this
      this.numberBumping = false
      setTimeout(function () {
        self.numberBumping = true
        setTimeout(function () {
          self.numberBumping = false
        }, 480)
      }, 30)
    },
    triggerPanelCatch() {
      const self = this
      this.panelCatching = false
      setTimeout(function () {
        self.panelCatching = true
        setTimeout(function () {
          self.panelCatching = false
        }, 520)
      }, 30)
    },
    playStarFlyIn(fromRect, toRect, count, done) {
      const self = this
      if (!toRect) {
        this.triggerPanelCatch()
        this.animateStarsTo(this.stars)
        this.triggerNumberBump()
        done()
        return
      }
      const sx = fromRect ? fromRect.left + fromRect.width / 2 : toRect.left + 120
      const sy = fromRect ? fromRect.top + fromRect.height / 2 : toRect.top + 320
      const tx = toRect.left + toRect.width * 0.36
      const ty = toRect.top + toRect.height / 2
      const duration = 780
      const stamp = Date.now()
      const stars = []

      this.burst = { x: sx, y: sy }
      setTimeout(function () {
        self.burst = null
      }, 460)

      for (let i = 0; i < count; i++) {
        const baseDelay = i * 180
        const arc = (i - (count - 1) / 2) * 16
        stars.push({
          id: 'm' + i + '_' + stamp,
          x: sx, y: sy, dx: 0, dy: 0,
          scale: 1.15, rotate: -18, opacity: 0, maxOpacity: 1,
          delay: baseDelay, duration: duration, arc: arc, sideDrift: 0,
          kind: 'main', glyph: '⭐'
        })
        for (let j = 1; j <= 5; j++) {
          stars.push({
            id: 't' + i + '_' + j + '_' + stamp,
            x: sx, y: sy, dx: 0, dy: 0,
            scale: 0.82 - j * 0.11, rotate: 0, opacity: 0, maxOpacity: Math.max(0.15, 0.85 - j * 0.14),
            delay: baseDelay + j * 55, duration: duration, arc: arc, sideDrift: 0,
            kind: 'trail', glyph: j <= 2 ? '⭐' : '✨'
          })
        }
        for (let k = 1; k <= 2; k++) {
          stars.push({
            id: 'd' + i + '_' + k + '_' + stamp,
            x: sx, y: sy, dx: 0, dy: 0,
            scale: k === 1 ? 0.46 : 0.34, rotate: 0, opacity: 0, maxOpacity: k === 1 ? 0.65 : 0.45,
            delay: baseDelay + k * 110, duration: duration, arc: arc,
            sideDrift: (i % 2 === 0 ? 1 : -1) * k * 26,
            kind: 'dust', glyph: '✨'
          })
        }
      }

      this.flyingStars = stars
      const start = Date.now()
      const total = Math.max.apply(null, stars.map(function (s) { return s.delay })) + duration
      const timer = setInterval(function () {
        const elapsed = Date.now() - start
        const next = stars.map(function (s) {
          const t = Math.min(1, Math.max(0, (elapsed - s.delay) / s.duration))
          const e = 1 - Math.pow(1 - t, 3)
          let opacity = 0
          if (elapsed >= s.delay) {
            opacity = t > 0.86 ? s.maxOpacity * (1 - t) / 0.14 : s.maxOpacity
          }
          const shrink = s.kind === 'main' ? 0.18 : 0.35
          return Object.assign({}, s, {
            dx: (tx - sx) * e + s.sideDrift * Math.sin(t * Math.PI),
            dy: (ty - sy) * e - Math.sin(t * Math.PI) * (32 + Math.abs(s.arc)),
            scale: s.scale * (1 - shrink * e),
            rotate: s.kind === 'main' ? (-18 + 36 * e) : 0,
            opacity: opacity
          })
        })
        self.flyingStars = next
        if (elapsed >= total) {
          clearInterval(timer)
          self.flyingStars = []
          self.burst = null
          self.triggerPanelCatch()
          self.animateStarsTo(self.stars)
          self.triggerNumberBump()
          done()
        }
      }, 30)
    },
    pushNotice(notice) {
      const id = 'n_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6)
      const list = this.notices.concat([Object.assign({ id: id }, notice)])
      this.notices = list.slice(-3)
      const self = this
      setTimeout(function () {
        self.removeNotice(id)
      }, 3200)
    },
    removeNotice(id) {
      this.notices = this.notices.filter(function (n) {
        return n.id !== id
      })
    },
    pushNotifications(res) {
      const badges = res.newBadges || []
      const badgeStars = res.badgeStars || 0
      if (res.fullBonus) {
        this.pushNotice({ icon: '🏆', title: '今日全勤达成！', desc: '所有作业都完成啦，明天继续加油～' })
      }
      if (badges.length === 1) {
        const b = badges[0]
        this.pushNotice({
          icon: b.icon,
          title: '🎊 解锁成就：' + b.name,
          desc: b.desc + '　奖励 +' + (b.reward || badgeStars) + ' ⭐'
        })
      } else if (badges.length > 1) {
        const names = badges.slice(0, 3).map(function (b) {
          return b.name
        }).join('、')
        this.pushNotice({
          icon: '🎉',
          title: '🎊 解锁 ' + badges.length + ' 枚新成就',
          desc: names + (badges.length > 3 ? ' 等' : '') + '　奖励 +' + badgeStars + ' ⭐'
        })
      }
      if (badges.length) {
        this.$refs.fireworks.play(badges.length + 1)
      }
      if (!res.fullBonus && !badges.length) {
        uni.showToast({ title: '🎉 太棒啦！+' + res.stars + ' ⭐', icon: 'none', duration: 1500 })
      }
    },
    showCelebration(res, taskId) {
      const self = this
      const query = uni.createSelectorQuery().in(this)
      query.select('.star-panel').boundingClientRect()
      query.select('#check-' + taskId).boundingClientRect()
      query.exec(function (rects) {
        const toRect = rects && rects[0]
        const fromRect = rects && rects[1]
        const count = Math.min(3, Math.max(2, res.stars || 2))
        self.playStarFlyIn(fromRect, toRect, count, function () {
          self.pushNotifications(res)
        })
      })
    },
    openConfirm(info, action) {
      this._confirmAction = action
      this.confirmInfo = info
      this.showConfirm = true
    },
    cancelConfirm() {
      this.showConfirm = false
    },
    confirmAction() {
      this.showConfirm = false
      if (this._confirmAction) this._confirmAction()
    },
    onCheck(e) {
      const id = e.currentTarget.dataset.id
      let target = null
      for (let i = 0; i < this.tasks.length; i++) {
        if (this.tasks[i].id === id) {
          target = this.tasks[i]
          break
        }
      }
      if (!target) return
      if (target.doneToday) {
        uni.showToast({ title: '今天已打卡，如需撤销请到「我的」-星星明细', icon: 'none', duration: 2000 })
        return
      }

      const praises = [
        { title: '小朋友，你真棒！', content: '「' + target.name + '」搞定啦？点一下，' + target.stars + ' 颗小星星马上飞进你的口袋～' },
        { title: '哇！又解锁一项本领', content: '「' + target.name + '」完成就打卡，' + target.stars + ' 颗星星归你，超厉害的！' },
        { title: '打卡小勇士上线啦 🦸', content: '「' + target.name + '」做得这么棒，确定打卡收下 ' + target.stars + ' 颗星星吗？' },
        { title: '星星等你带回家 ⭐', content: '「' + target.name + '」完成啦！确定打卡，奖励你 ' + target.stars + ' 颗星星哟～' }
      ]
      const praise = praises[Math.floor(Math.random() * praises.length)]
      this.openConfirm({
        title: praise.title,
        content: praise.content,
        confirmText: '确定打卡',
        cancelText: '还没完成',
        emoji: target.icon
      }, () => {
        const res = store.checkIn(id)
        if (res.ok) {
          this.refresh({ deferStars: true })
          this.showCelebration(res, id)
        } else {
          uni.showToast({ title: res.msg, icon: 'none' })
        }
      })
    },
    onGateVisible(visible) {
      this.gateVisible = visible
    },
    openMakeup() {
      this.$refs.gate.request(() => {
        this.makeupDates = buildMakeupDates()
        this.selectedDate = this.makeupDates[this.makeupDates.length - 1].date
        this.makeupTasks = store.getMakeupTasks(this.selectedDate)
        this.showMakeup = true
      })
    },
    closeMakeup() {
      this.showMakeup = false
    },
    pickDate(e) {
      this.selectedDate = e.currentTarget.dataset.date
      this.makeupTasks = store.getMakeupTasks(this.selectedDate)
    },
    onMakeup(e) {
      const id = e.currentTarget.dataset.id
      let target = null
      for (let i = 0; i < this.makeupTasks.length; i++) {
        if (this.makeupTasks[i].id === id) {
          target = this.makeupTasks[i]
          break
        }
      }
      if (!target || target.doneOnDate) return

      let dateLabel = this.selectedDate
      for (let i = 0; i < this.makeupDates.length; i++) {
        if (this.makeupDates[i].date === this.selectedDate) {
          dateLabel = this.makeupDates[i].label
          break
        }
      }

      this.openConfirm({
        title: '确认补打卡',
        content: '确定补打「' + target.name + '」（' + dateLabel + '）吗？将获得 ' + target.stars + ' 颗星星～',
        confirmText: '确认补卡',
        cancelText: '取消',
        emoji: target.icon
      }, () => {
        const res = store.makeupCheckIn(id, this.selectedDate)
        this.makeupTasks = store.getMakeupTasks(this.selectedDate)
        this.refresh()
        if (res.ok) {
          uni.showToast({ title: '🗓️ 补卡成功，+' + res.stars + ' ⭐', icon: 'none' })
          if (res.newBadges && res.newBadges.length) {
            this.pushNotifications({ fullBonus: false, stars: res.stars, newBadges: res.newBadges, badgeStars: res.badgeStars })
          }
        } else {
          uni.showToast({ title: res.msg, icon: 'none' })
        }
      })
    },
    goTasks() {
      uni.switchTab({ url: '/pages/tasks/tasks' })
    },
    goRewards() {
      uni.switchTab({ url: '/pages/rewards/rewards' })
    },
    goProfile() {
      uni.switchTab({ url: '/pages/profile/profile' })
    }
  }
}
</script>

<style scoped>
.hero-title {
  font-size: 36rpx;
  font-weight: 700;
  line-height: 1.3;
}

.hero-sub {
  font-size: 24rpx;
  opacity: 0.92;
  margin-top: 8rpx;
}

.star-panel {
  display: flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.22);
  border-radius: 24rpx;
  padding: 24rpx;
  margin-top: 28rpx;
}

.star-badge {
  font-size: 64rpx;
  width: 96rpx;
  text-align: center;
}

.star-text {
  flex: 1;
  margin-left: 8rpx;
}

.star-num {
  font-size: 56rpx;
  font-weight: 800;
  line-height: 1;
}

.star-label {
  font-size: 24rpx;
  opacity: 0.9;
  margin-top: 8rpx;
}

.star-link {
  font-size: 24rpx;
  opacity: 0.9;
}

.progress-block {
  margin-top: 28rpx;
}

.progress-head {
  display: flex;
  justify-content: space-between;
  font-size: 24rpx;
  margin-bottom: 12rpx;
}

.progress-track {
  height: 14rpx;
  background: rgba(255, 255, 255, 0.32);
  border-radius: 10rpx;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: #fff;
  border-radius: 10rpx;
  transition: width 0.3s ease;
}

.task-list {
  display: flex;
  flex-direction: column;
}

.task-item {
  display: flex;
  align-items: center;
  padding: 24rpx;
  margin-bottom: 16rpx;
}

.task-item.is-done {
  opacity: 0.7;
}

.task-icon {
  width: 80rpx;
  height: 80rpx;
  line-height: 80rpx;
  text-align: center;
  font-size: 44rpx;
  background: var(--icon-bg);
  border-radius: 20rpx;
}

.task-main {
  flex: 1;
  margin-left: 20rpx;
}

.task-name {
  font-size: 30rpx;
  font-weight: 600;
}

.task-sub {
  font-size: 24rpx;
  color: #a0a4ab;
  margin-top: 8rpx;
}

.star-word {
  color: var(--primary);
  font-weight: 600;
}

.check-btn {
  padding: 14rpx 28rpx;
  border-radius: 999rpx;
  background: linear-gradient(135deg, var(--grad-start), var(--grad-end));
  color: #fff;
  font-size: 26rpx;
  font-weight: 600;
}

.check-btn.checked {
  background: #f1f2f6;
  color: #a0a4ab;
}

.reward-entry {
  display: flex;
  align-items: center;
  margin-top: 16rpx;
  padding: 24rpx;
}

.reward-entry-icon {
  font-size: 48rpx;
  width: 80rpx;
  text-align: center;
}

.reward-entry-main {
  flex: 1;
  margin-left: 12rpx;
}

.reward-entry-title {
  font-size: 30rpx;
  font-weight: 600;
}

.reward-entry-sub {
  font-size: 24rpx;
  color: #a0a4ab;
  margin-top: 8rpx;
}

.reward-entry-arrow {
  font-size: 40rpx;
  color: #c8ccd2;
}

.section-actions {
  display: flex;
  align-items: center;
}

.section-actions .section-action {
  margin-left: 24rpx;
}

.form-label {
  font-size: 26rpx;
  color: #747d8c;
  margin-bottom: 12rpx;
}

.date-list {
  display: flex;
  flex-wrap: wrap;
}

.date-item {
  font-size: 24rpx;
  color: #747d8c;
  background: var(--tint);
  padding: 14rpx 20rpx;
  border-radius: 16rpx;
  margin: 0 14rpx 14rpx 0;
  border: 2rpx solid transparent;
}

.date-item.active {
  color: var(--primary-dark);
  background: var(--soft);
  border-color: var(--primary);
  font-weight: 600;
}

.makeup-task-label {
  margin-top: 20rpx;
}

.makeup-task {
  display: flex;
  align-items: center;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #f4f4f6;
}

.makeup-icon {
  width: 72rpx;
  height: 72rpx;
  line-height: 72rpx;
  text-align: center;
  font-size: 38rpx;
  background: var(--icon-bg);
  border-radius: 18rpx;
}

.makeup-main {
  flex: 1;
  margin-left: 18rpx;
}

.makeup-name {
  font-size: 28rpx;
  font-weight: 600;
}

.makeup-sub {
  font-size: 22rpx;
  color: #a0a4ab;
  margin-top: 6rpx;
}

.makeup-btn {
  font-size: 24rpx;
  color: #fff;
  background: linear-gradient(135deg, var(--grad-start), var(--grad-end));
  padding: 12rpx 26rpx;
  border-radius: 999rpx;
  font-weight: 600;
}

.makeup-btn.disabled {
  background: #f1f2f6;
  color: #a0a4ab;
}

.footer-tip {
  text-align: center;
  font-size: 28rpx;
  color: #747d8c;
  font-weight: 500;
  line-height: 1.5;
  margin-top: 40rpx;
}

.reminder-banner {
  display: flex;
  align-items: center;
  background: var(--soft);
  border-radius: 18rpx;
  padding: 18rpx 24rpx;
  margin-bottom: 20rpx;
}

.reminder-text {
  flex: 1;
  font-size: 24rpx;
  color: var(--primary-dark);
  font-weight: 600;
  line-height: 1.4;
}

.reminder-close {
  font-size: 22rpx;
  color: var(--primary-dark);
  background: #fff;
  padding: 8rpx 18rpx;
  border-radius: 999rpx;
  margin-left: 16rpx;
  white-space: nowrap;
}

.star-panel.catching {
  animation: panelCatch 0.5s ease-out;
}

@keyframes panelCatch {
  0% { transform: scale(1); }
  45% { transform: scale(1.05); box-shadow: 0 0 0 8rpx rgba(255, 255, 255, 0.32); }
  100% { transform: scale(1); }
}

.star-num.bumping {
  animation: numberBump 0.45s ease-out;
}

@keyframes numberBump {
  0% { transform: scale(1); }
  35% { transform: scale(1.28); color: #fff; }
  100% { transform: scale(1); }
}

.star-fly-layer {
  position: fixed;
  left: 0;
  top: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  z-index: 95;
}

.fly-particle {
  position: absolute;
  line-height: 1;
  text-align: center;
  margin-left: -18px;
  margin-top: -18px;
  transform-origin: center center;
}

.fly-main {
  font-size: 72rpx;
  text-shadow: 0 0 16rpx rgba(255, 196, 70, 0.95), 0 4rpx 14rpx rgba(255, 145, 20, 0.5);
}

.fly-trail {
  font-size: 48rpx;
  text-shadow: 0 0 12rpx rgba(255, 200, 80, 0.85);
}

.fly-dust {
  font-size: 32rpx;
  text-shadow: 0 0 10rpx rgba(255, 220, 130, 0.9);
}

.fly-burst {
  position: absolute;
  width: 56rpx;
  height: 56rpx;
  border-radius: 50%;
  border: 4rpx solid rgba(255, 208, 90, 0.95);
  box-shadow: 0 0 20rpx rgba(255, 196, 70, 0.75);
  margin-left: -14px;
  margin-top: -14px;
  animation: burstRing 0.46s ease-out forwards;
}

@keyframes burstRing {
  0% { transform: scale(0.4); opacity: 0.95; }
  100% { transform: scale(2.6); opacity: 0; }
}

.notice-stack {
  position: fixed;
  left: 24rpx;
  right: 24rpx;
  top: 20rpx;
  z-index: 200;
  pointer-events: none;
}

.notice-item {
  display: flex;
  align-items: center;
  background: #fff;
  border-radius: 20rpx;
  padding: 20rpx 24rpx;
  margin-bottom: 16rpx;
  box-shadow: 0 10rpx 30rpx rgba(120, 80, 30, 0.16);
  border-left: 8rpx solid var(--primary);
  pointer-events: auto;
  animation: noticeIn 0.28s ease-out;
}

.notice-icon {
  font-size: 48rpx;
  line-height: 1;
  margin-right: 18rpx;
}

.notice-main {
  flex: 1;
}

.notice-title {
  font-size: 28rpx;
  font-weight: 700;
  color: #2f3542;
}

.notice-desc {
  font-size: 22rpx;
  color: #747d8c;
  margin-top: 6rpx;
  line-height: 1.4;
}

.notice-close {
  font-size: 32rpx;
  color: #c8ccd2;
  margin-left: 16rpx;
  padding: 0 8rpx;
}

@keyframes noticeIn {
  0% { opacity: 0; transform: translateY(-30rpx); }
  100% { opacity: 1; transform: translateY(0); }
}
</style>
