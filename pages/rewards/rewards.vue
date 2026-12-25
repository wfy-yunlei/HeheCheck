<template>
  <view class="root">
  <view class="page" :style="themeStyle">
    <view class="hero small">
      <view class="star-summary">
        <view class="summary-icon">⭐</view>
        <view class="summary-text">
          <view class="summary-label">可用星星</view>
          <view class="summary-num">{{stars}}</view>
        </view>
        <view class="summary-hint">攒星星 · 换奖励</view>
      </view>
    </view>

    <view class="section-head reward-head">
      <view class="section-title">🎁 奖励商城</view>
      <view class="add-btn" @tap="showAdd">＋ 新增奖励</view>
    </view>

    <view class="reward-grid">
      <view :class="['reward-card', 'card', manageId === item.id ? 'manage-open' : '']" v-for="item in rewards" :key="item.id">
        <view class="reward-manage" :data-id="item.id" @tap.stop="openManage">⋯</view>
        <view v-if="manageId === item.id" class="manage-popover" @tap.stop="noop">
          <view class="manage-item" :data-id="item.id" @tap="onManageEdit">编辑</view>
          <view class="manage-item danger" :data-id="item.id" @tap="onManageDelete">删除</view>
        </view>
        <view class="reward-icon">{{item.icon}}</view>
        <view class="reward-name">{{item.name}}</view>
        <view class="reward-cost"><text class="star-glyph">⭐</text> {{item.cost}}</view>
        <view :class="['redeem-btn', item.canRedeem ? '' : 'disabled']" :data-id="item.id" @tap="onRedeem">
          {{item.canRedeem ? '立即兑换' : '星星不够'}}
        </view>
      </view>
    </view>

    <view v-if="rewards.length === 0" class="empty card">还没有奖励，点击上方按钮新增吧～</view>

    <view class="section">
      <view class="section-head">
        <view class="section-title">🧾 兑换记录</view>
      </view>
      <view class="record-list card">
        <view class="record-item" v-for="item in redeemRecords" :key="item.id">
          <view class="record-icon">🎁</view>
          <view class="record-main">
            <view class="record-title">{{item.title}}</view>
            <view class="record-time">{{item.timeStr}}</view>
          </view>
          <view class="record-cost">-{{item.stars}} ⭐</view>
          <view v-if="canUndo(item)" class="undo-btn" :data-id="item.id" @tap="onUndo">撤销</view>
        </view>
        <view v-if="redeemRecords.length === 0" class="empty">还没有兑换记录，加油攒星星吧～</view>
      </view>
    </view>
  </view>

  <view v-if="manageId" class="manage-mask" @tap="closeManage"></view>

  <view v-if="showForm" class="mask" :style="themeStyle" @tap="closeForm">
    <view class="modal" @tap.stop="noop">
      <view class="modal-title">{{editingId ? '编辑奖励' : '新增奖励'}}</view>

      <scroll-view class="modal-body" scroll-y>
      <view class="form-row">
        <view class="form-label">奖励名称</view>
        <input class="form-input" :value="form.name" @input="onNameInput" placeholder="例如：看动画片 30 分钟" maxlength="24" cursor-spacing="20" />
      </view>

      <view class="form-row">
        <view class="form-label">选择一个图标</view>
        <view class="emoji-grid">
          <view :class="['emoji-item', form.icon === item ? 'active' : '']" v-for="item in emojiOptions" :key="item" :data-emoji="item" @tap="pickEmoji">{{item}}</view>
        </view>
      </view>

      <view class="form-row">
        <view class="form-label">需要多少星星</view>
        <input class="form-input" type="number" :value="form.cost" @input="onCostInput" placeholder="例如：10" cursor-spacing="20" />
      </view>

      </scroll-view>

      <view class="modal-actions">
        <view class="btn btn-ghost" @tap="closeForm">取消</view>
        <view class="btn btn-primary" @tap="save">保存</view>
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
          <view class="btn btn-ghost" @tap="cancelConfirm">取消</view>
          <view :class="['btn', confirmInfo.danger ? 'btn-danger' : 'btn-primary']" @tap="confirmAction">{{confirmInfo.confirmText}}</view>
        </view>
      </view>
    </view>
  </view>

  <notice-stack ref="notices" :themeStyle="themeStyle" />
  <fireworks ref="fireworks" />
  <parent-gate ref="gate" :visible="gateVisible" :themeStyle="themeStyle" @update:visible="onGateVisible" @changed="refresh" />
  </view>
</template>

<script>
import store from '@/utils/store'
import theme from '@/utils/theme'
import themeMixin from '@/utils/theme-mixin'
import ParentGate from '@/components/parent-gate/parent-gate.vue'
import Fireworks from '@/components/fireworks/fireworks.vue'
import NoticeStack from '@/components/notice-stack/notice-stack.vue'
import sound from '@/utils/firework-sound'

export default {
  components: { ParentGate, Fireworks, NoticeStack },
  mixins: [themeMixin],
  data() {
    return {
      gateVisible: false,
      stars: 0,
      rewards: [],
      redeemRecords: [],
      showForm: false,
      editingId: '',
      manageId: '',
      showConfirm: false,
      confirmInfo: { title: '', content: '', confirmText: '确定', danger: false },
      form: { name: '', icon: '🎁', cost: 10 },
      emojiOptions: [
        '🎁', '📺', '🍦', '🎮', '🌳', '📕', '🍬', '🧸', '🎨', '🏊',
        '🍕', '🚲', '🍔', '🍟', '🍣', '🍩', '🍪', '🧁', '🍫', '🍓',
        '🍉', '🥤', '🎡', '🎢', '🎠', '🎪', '⚽', '🏀', '🧩', '🎲',
        '🪁', '🎈', '🎀', '🎬', '🎧', '🎤', '🕹️', '✈️', '🚗', '🏕️',
        '🏖️', '💎', '👑', '🌟', '🏆', '📷', '🛍️'
      ]
    }
  },
  onShow() {
    this.refresh()
  },
  onUnload() {
    if (this.$refs.fireworks) this.$refs.fireworks.stop()
  },
  methods: {
    refresh() {
      this.themeStyle = theme.getThemeStyle()
      theme.applySystemTheme()
      const records = store.getRecords().filter(function (r) {
        return r.type === 'redeem'
      })
      this.stars = store.getStars()
      this.rewards = store.decorateRewards()
      this.redeemRecords = records.slice(0, 30)
    },
    noop() {},
    canUndo(item) {
      return store.canUndo(item)
    },
    onGateVisible(visible) {
      this.gateVisible = visible
    },
    showAdd() {
      this.$refs.gate.request(() => {
        this.showForm = true
        this.editingId = ''
        this.form = { name: '', icon: '🎁', cost: 10 }
      })
    },
    openManage(e) {
      const id = e.currentTarget.dataset.id
      this.$refs.gate.request(() => {
        this.manageId = id
      })
    },
    closeManage() {
      this.manageId = ''
    },
    showEditForm(id) {
      const list = store.getRewards()
      let target = null
      for (let i = 0; i < list.length; i++) {
        if (list[i].id === id) {
          target = list[i]
          break
        }
      }
      if (!target) return
      this.showForm = true
      this.editingId = id
      this.form = { name: target.name, icon: target.icon, cost: target.cost }
    },
    onManageEdit(e) {
      const id = e.currentTarget.dataset.id
      this.manageId = ''
      this.showEditForm(id)
    },
    onManageDelete(e) {
      const id = e.currentTarget.dataset.id
      this.manageId = ''
      this.openConfirm({
        title: '删除奖励',
        content: '确定要删除这个奖励吗？',
        confirmText: '删除',
        danger: true
      }, () => {
        const list = store.getRewards().filter(function (r) {
          return r.id !== id
        })
        store.saveRewards(list)
        this.refresh()
        uni.showToast({ title: '已删除', icon: 'success' })
      })
    },
    closeForm() {
      this.showForm = false
    },
    onNameInput(e) {
      this.form.name = e.detail.value
    },
    onCostInput(e) {
      this.form.cost = e.detail.value
    },
    pickEmoji(e) {
      this.form.icon = e.currentTarget.dataset.emoji
    },
    save() {
      const name = String(this.form.name || '').trim()
      const cost = parseInt(this.form.cost, 10)
      if (!name) {
        uni.showToast({ title: '请输入奖励名称', icon: 'none' })
        return
      }
      if (!cost || cost < 1 || cost > 9999) {
        uni.showToast({ title: '星星数请填 1～9999', icon: 'none' })
        return
      }

      const list = store.getRewards()
      if (this.editingId) {
        let found = false
        for (let i = 0; i < list.length; i++) {
          if (list[i].id === this.editingId) {
            list[i].name = name
            list[i].icon = this.form.icon
            list[i].cost = cost
            found = true
            break
          }
        }
        if (!found) return
      } else {
        list.push({
          id: 'r' + Date.now(),
          name: name,
          icon: this.form.icon,
          cost: cost
        })
      }

      store.saveRewards(list)
      this.showForm = false
      uni.showToast({ title: '已保存', icon: 'success' })
      this.refresh()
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
    onUndo(e) {
      const id = e.currentTarget.dataset.id
      this.$refs.gate.request(() => {
        this.openConfirm({
          title: '撤销兑换',
          content: '撤销后将返还本次扣除的星星，确定吗？',
          confirmText: '撤销'
        }, () => {
          const res = store.undoRecord(id)
          uni.showToast({ title: res.ok ? '已撤销，星星已返还' : res.msg, icon: 'none' })
          this.refresh()
        })
      })
    },
    onRedeem(e) {
      const id = e.currentTarget.dataset.id
      let target = null
      for (let i = 0; i < this.rewards.length; i++) {
        if (this.rewards[i].id === id) {
          target = this.rewards[i]
          break
        }
      }
      if (!target) return
      if (!target.canRedeem) {
        uni.showToast({ title: '星星还不够哦', icon: 'none' })
        return
      }
      this.openConfirm({
        title: '确认兑换',
        emoji: target.icon,
        content: '确定要用 ' + target.cost + ' ⭐ 兑换「' + target.name + '」吗？',
        confirmText: '兑换'
      }, () => {
        sound.unlock()
        const result = store.redeem(id)
        if (result.ok) {
          const badges = result.newBadges || []
          if (badges.length) {
            this.$refs.fireworks.play(badges.length + 1)
            if (badges.length === 1) {
              const b = badges[0]
              this.$refs.notices.push({
                icon: b.icon,
                title: '🎊 解锁成就：' + b.name,
                desc: b.desc + '　奖励 +' + (b.reward || result.badgeStars) + ' ⭐'
              })
            } else {
              const names = badges.slice(0, 3).map(function (b) {
                return b.name
              }).join('、')
              this.$refs.notices.push({
                icon: '🎉',
                title: '🎊 解锁 ' + badges.length + ' 枚新成就',
                desc: names + (badges.length > 3 ? ' 等' : '') + '　奖励 +' + result.badgeStars + ' ⭐'
              })
            }
          } else {
            uni.showToast({ title: '🎉 兑换成功', icon: 'none', duration: 1800 })
          }
          this.refresh()
        } else {
          uni.showToast({ title: result.msg, icon: 'none' })
        }
      })
    }
  }
}
</script>

<style scoped>
.hero.small {
  padding: 28rpx 32rpx;
}

.star-summary {
  display: flex;
  align-items: center;
}

.summary-icon {
  width: 96rpx;
  height: 96rpx;
  line-height: 96rpx;
  font-size: 64rpx;
  text-align: center;
  filter: drop-shadow(0 3rpx 6rpx rgba(110, 55, 0, 0.35));
}

.summary-text {
  margin-left: 16rpx;
  flex: 1;
}

.summary-label {
  font-size: 24rpx;
  opacity: 0.9;
}

.summary-num {
  font-size: 52rpx;
  font-weight: 800;
  line-height: 1.1;
}

.summary-hint {
  font-size: 24rpx;
  opacity: 0.9;
}

.reward-head {
  margin-top: 32rpx;
}

.add-btn {
  background: linear-gradient(135deg, var(--grad-start), var(--grad-end));
  color: #fff;
  font-size: 24rpx;
  font-weight: 600;
  padding: 12rpx 24rpx;
  border-radius: 999rpx;
}

.reward-grid {
  display: flex;
  flex-wrap: wrap;
  margin: 0 -10rpx;
}

.reward-card {
  width: calc(50% - 20rpx);
  margin: 0 10rpx 20rpx;
  padding: 28rpx 20rpx 20rpx;
  box-sizing: border-box;
  text-align: center;
  position: relative;
}

.reward-card.manage-open {
  z-index: 60;
}

.reward-manage {
  position: absolute;
  top: 8rpx;
  right: 8rpx;
  width: 52rpx;
  height: 52rpx;
  line-height: 44rpx;
  border-radius: 50%;
  font-size: 32rpx;
  color: #b8bcc4;
}

.manage-open .reward-manage {
  color: var(--primary-dark);
  background: var(--soft);
}

.manage-popover {
  position: absolute;
  top: 62rpx;
  right: 8rpx;
  width: 132rpx;
  background: #fff;
  border-radius: 16rpx;
  box-shadow: 0 8rpx 28rpx rgba(0, 0, 0, 0.14);
  overflow: hidden;
  z-index: 62;
}

.manage-item {
  font-size: 26rpx;
  color: #2f3542;
  padding: 18rpx 0;
  border-bottom: 1rpx solid #f4f4f6;
}

.manage-item:last-child {
  border-bottom: none;
}

.manage-item.danger {
  color: #e05a5a;
}

.manage-mask {
  position: fixed;
  left: 0;
  top: 0;
  right: 0;
  bottom: 0;
  z-index: 50;
}

.reward-icon {
  font-size: 72rpx;
  line-height: 1.2;
}

.reward-name {
  font-size: 27rpx;
  font-weight: 600;
  margin-top: 12rpx;
  height: 76rpx;
  overflow: hidden;
}

.reward-cost {
  font-size: 26rpx;
  color: var(--primary);
  font-weight: 700;
  margin: 8rpx 0 18rpx;
}

.redeem-btn {
  height: 64rpx;
  line-height: 64rpx;
  border-radius: 999rpx;
  background: linear-gradient(135deg, var(--grad-start), var(--grad-end));
  color: #fff;
  font-size: 26rpx;
  font-weight: 600;
}

.redeem-btn.disabled {
  background: #f1f2f6;
  color: #b8bcc4;
}

.record-list {
  padding: 8rpx 24rpx;
}

.record-item {
  display: flex;
  align-items: center;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #f4f4f6;
}

.record-item:last-child {
  border-bottom: none;
}

.record-icon {
  font-size: 36rpx;
}

.record-main {
  flex: 1;
  margin-left: 16rpx;
}

.record-title {
  font-size: 27rpx;
}

.record-time {
  font-size: 22rpx;
  color: #b8bcc4;
  margin-top: 6rpx;
}

.record-cost {
  font-size: 26rpx;
  color: #e05a5a;
  font-weight: 600;
}

.undo-btn {
  font-size: 22rpx;
  color: var(--primary-dark);
  background: var(--soft);
  padding: 8rpx 18rpx;
  border-radius: 999rpx;
  margin-left: 14rpx;
  white-space: nowrap;
}

</style>
