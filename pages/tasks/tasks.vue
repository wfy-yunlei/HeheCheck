<template>
  <view class="root">
  <view class="page" :style="themeStyle">
    <view class="tip-bar">💡 每完成一项作业，就能获得对应的星星</view>

    <view class="section-head">
      <view class="section-title">我的作业任务</view>
      <view class="add-btn" @tap="showAdd">＋ 新增任务</view>
    </view>

    <view class="task-list">
      <view class="task-item card" v-for="item in tasks" :key="item.id">
        <view class="task-top">
          <view class="task-icon">{{item.icon}}</view>
          <view class="task-main">
            <view class="task-name">{{item.name}}</view>
            <view class="task-sub">完成可得 <text class="star-glyph">⭐</text> {{item.stars}} · 连续 {{item.streak}} 天</view>
          </view>
          <view :class="['done-badge', item.doneToday ? '' : 'pending']">
            {{item.doneToday ? '今日已打卡' : '待打卡'}}
          </view>
        </view>
        <view class="task-bottom">
          <view class="task-stat">累计获得 <text class="star-glyph">⭐</text> {{item.totalEarned}}</view>
          <view class="item-actions">
            <view class="mini-btn" :data-id="item.id" @tap="onEdit">编辑</view>
            <view class="mini-btn danger" :data-id="item.id" @tap="onDelete">删除</view>
          </view>
        </view>
      </view>
    </view>

    <view v-if="tasks.length === 0" class="empty card">还没有任务，点击上方按钮新增吧～</view>
  </view>

  <view v-if="showForm" class="mask" :style="themeStyle" @tap="closeForm">
    <view class="modal" @tap.stop="noop">
      <view class="modal-title">{{editingId ? '编辑任务' : '新增任务'}}</view>

      <scroll-view class="modal-body" scroll-y>
      <view class="form-row">
        <view class="form-label">任务名称</view>
        <input class="form-input" :value="form.name" @input="onNameInput" placeholder="例如：语文作业" maxlength="20" cursor-spacing="20" />
      </view>

      <view class="form-row">
        <view class="form-label">选择一个图标</view>
        <view class="emoji-grid">
          <view :class="['emoji-item', form.icon === item ? 'active' : '']" v-for="item in emojiOptions" :key="item" :data-emoji="item" @tap="pickEmoji">{{item}}</view>
        </view>
      </view>

      <view class="form-row">
        <view class="form-label">完成可得星星</view>
        <input class="form-input" type="number" :value="form.stars" @input="onStarsInput" placeholder="例如：2" cursor-spacing="20" />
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

  <parent-gate ref="gate" :visible="gateVisible" :themeStyle="themeStyle" @update:visible="onGateVisible" @changed="refresh" />
  </view>
</template>

<script>
import store from '@/utils/store'
import theme from '@/utils/theme'
import themeMixin from '@/utils/theme-mixin'
import ParentGate from '@/components/parent-gate/parent-gate.vue'

export default {
  components: { ParentGate },
  mixins: [themeMixin],
  data() {
    return {
      gateVisible: false,
      tasks: [],
      showForm: false,
      editingId: '',
      showConfirm: false,
      confirmInfo: { title: '', content: '', confirmText: '确定', danger: false },
      form: { name: '', icon: '📝', stars: 2 },
      emojiOptions: [
        '📖', '➗', '🔤', '📚', '✏️', '🧮', '📝', '✍️', '📓', '📌',
        '🧪', '🔬', '🌍', '🗺️', '💻', '🗣️', '🎹', '🎨', '🎒', '🧹',
        '🛏️', '🪥', '🧼', '🧺', '🍽️', '🚿', '👕', '🧦', '👟', '🏃',
        '⚽', '🏀', '🏓', '🏸', '🚴', '🏊', '🤸', '🎵', '🎤', '💃',
        '🎭', '🐶', '🐱', '🌱', '⭐', '✅'
      ]
    }
  },
  onShow() {
    this.refresh()
  },
  methods: {
    refresh() {
      this.themeStyle = theme.getThemeStyle()
      theme.applySystemTheme()
      this.tasks = store.decorateTasks()
    },
    noop() {},
    onGateVisible(visible) {
      this.gateVisible = visible
    },
    showAdd() {
      this.$refs.gate.request(() => {
        this.showForm = true
        this.editingId = ''
        this.form = { name: '', icon: '📝', stars: 2 }
      })
    },
    onEdit(e) {
      const id = e.currentTarget.dataset.id
      this.$refs.gate.request(() => {
        const list = store.getTasks()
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
        this.form = { name: target.name, icon: target.icon, stars: target.stars }
      })
    },
    closeForm() {
      this.showForm = false
    },
    onNameInput(e) {
      this.form.name = e.detail.value
    },
    onStarsInput(e) {
      this.form.stars = e.detail.value
    },
    pickEmoji(e) {
      this.form.icon = e.currentTarget.dataset.emoji
    },
    save() {
      const name = String(this.form.name || '').trim()
      const stars = parseInt(this.form.stars, 10)
      if (!name) {
        uni.showToast({ title: '请输入任务名称', icon: 'none' })
        return
      }
      if (!stars || stars < 1 || stars > 99) {
        uni.showToast({ title: '星星数请填 1～99', icon: 'none' })
        return
      }

      const list = store.getTasks()
      if (this.editingId) {
        let found = false
        for (let i = 0; i < list.length; i++) {
          if (list[i].id === this.editingId) {
            list[i].name = name
            list[i].icon = this.form.icon
            list[i].stars = stars
            found = true
            break
          }
        }
        if (!found) return
      } else {
        list.push({
          id: 't' + Date.now(),
          name: name,
          icon: this.form.icon,
          stars: stars,
          lastDone: ''
        })
      }

      store.saveTasks(list)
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
    onDelete(e) {
      const id = e.currentTarget.dataset.id
      this.$refs.gate.request(() => {
        this.openConfirm({
          title: '删除任务',
          content: '确定要删除这个任务吗？',
          confirmText: '删除',
          danger: true
        }, () => {
          const list = store.getTasks().filter(function (t) {
            return t.id !== id
          })
          store.saveTasks(list)
          this.refresh()
          uni.showToast({ title: '已删除', icon: 'success' })
        })
      })
    }
  }
}
</script>

<style scoped>
.tip-bar {
  background: var(--soft);
  color: var(--primary-dark);
  font-size: 24rpx;
  padding: 20rpx 24rpx;
  border-radius: 16rpx;
  margin-bottom: 28rpx;
}

.add-btn {
  background: linear-gradient(135deg, var(--grad-start), var(--grad-end));
  color: #fff;
  font-size: 24rpx;
  font-weight: 600;
  padding: 12rpx 24rpx;
  border-radius: 999rpx;
}

.task-list {
  display: flex;
  flex-direction: column;
}

.task-item {
  padding: 24rpx;
  margin-bottom: 16rpx;
}

.task-top {
  display: flex;
  align-items: center;
}

.task-icon {
  width: 84rpx;
  height: 84rpx;
  line-height: 84rpx;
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
  font-size: 23rpx;
  color: #a0a4ab;
  margin-top: 8rpx;
}

.done-badge {
  font-size: 22rpx;
  color: #2e9b6f;
  background: #e6f7ef;
  padding: 10rpx 18rpx;
  border-radius: 999rpx;
  white-space: nowrap;
}

.done-badge.pending {
  color: var(--primary-dark);
  background: var(--soft);
}

.task-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 20rpx;
  padding-top: 20rpx;
  border-top: 1rpx solid #f4f4f6;
}

.task-stat {
  font-size: 23rpx;
  color: var(--primary);
}

.item-actions {
  display: flex;
}

.mini-btn {
  font-size: 23rpx;
  color: #747d8c;
  background: #f1f2f6;
  padding: 10rpx 22rpx;
  border-radius: 999rpx;
  margin-left: 12rpx;
}

.mini-btn.danger {
  color: #e05a5a;
  background: #fdeeee;
}
</style>
