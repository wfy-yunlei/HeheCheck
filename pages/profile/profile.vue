<template>
  <view class="root">
    <view class="page" :style="themeStyle">
      <view class="hero profile-hero" @tap="editProfile">
        <image v-if="profile.avatarImage" class="avatar-img" :src="profile.avatarImage" mode="aspectFill" />
        <view v-else class="avatar">{{profile.avatar}}</view>
        <view class="nickname">{{profile.name}}</view>
        <view class="hero-sub signature">{{profile.signature}}</view>
        <view class="edit-hint">✏️ 点击编辑资料</view>
      </view>

      <view class="stat-grid card">
        <view class="stat-item">
          <view class="stat-num">{{stat.totalEarned}}</view>
          <view class="stat-label">累计星星</view>
        </view>
        <view class="stat-item">
          <view class="stat-num">{{checkinDays}}</view>
          <view class="stat-label">打卡天数</view>
        </view>
        <view class="stat-item">
          <view class="stat-num">{{streak}}</view>
          <view class="stat-label">连续天数</view>
        </view>
        <view class="stat-item">
          <view class="stat-num">{{stat.redeemCount}}</view>
          <view class="stat-label">兑换次数</view>
        </view>
      </view>

      <view class="section">
        <view class="section-head">
          <view class="section-title">🎨 主题风格</view>
        </view>
        <view class="theme-list card">
          <view
            :class="['theme-item', themeId === item.id ? 'active' : '']"
            v-for="item in themes"
            :key="item.id"
            :data-id="item.id"
            @tap="onSelectTheme"
          >
            <view class="theme-dot" :style="{ background: item.primary }"></view>
            <view class="theme-name">{{item.name}}</view>
            <view v-if="themeId === item.id" class="theme-check">✓</view>
          </view>
        </view>
      </view>

      <view class="section">
        <view class="section-head">
          <view class="section-title">📊 每日星星</view>
          <view class="section-action">最近 7 天</view>
        </view>
        <view class="chart-card card">
          <view class="chart-col" v-for="item in dailyStats" :key="item.date">
            <view class="chart-value">{{item.earned}}</view>
            <view class="chart-bar-wrap">
              <view class="chart-bar" :style="{ height: item.barHeight + 'rpx' }"></view>
            </view>
            <view class="chart-label">{{item.label}}</view>
          </view>
        </view>
      </view>

      <view class="section">
        <view class="section-head">
          <view class="section-title">🏆 我的成就</view>
          <view class="section-action" @tap="openBadgeList">更多 ›</view>
        </view>
        <view class="badge-grid card">
          <view :class="['badge-item', item.unlocked ? '' : 'locked']" v-for="item in badges.slice(0, 6)" :key="item.id">
            <view class="badge-icon">{{item.icon}}</view>
            <view class="badge-name">{{item.name}}</view>
            <view class="badge-desc">{{item.desc}}</view>
            <view class="badge-reward">⭐ {{item.reward}}</view>
          </view>
        </view>
      </view>

      <view class="section">
        <view class="section-head">
          <view class="section-title">⭐ 星星明细</view>
          <view class="section-action">最近 60 条</view>
        </view>
        <view class="record-list card">
          <view class="record-item" v-for="item in records" :key="item.id">
            <view class="record-icon">{{item.type === 'checkin' ? (item.makeup ? '🗓️' : '⭐') : (item.type === 'bonus' ? '🏆' : '🎁')}}</view>
            <view class="record-main">
              <view class="record-title">{{item.title}}</view>
              <view class="record-time">{{item.timeStr}}</view>
            </view>
            <view :class="['record-stars', item.type === 'redeem' ? 'minus' : '']">
              {{item.type === 'redeem' ? '-' : '+'}}{{item.stars}}
            </view>
            <view v-if="canUndo(item)" class="undo-btn" :data-id="item.id" @tap="onUndo">撤销</view>
          </view>
          <view v-if="records.length === 0" class="empty">还没有记录，去首页打卡吧～</view>
        </view>
      </view>

      <view class="parent-entry" @tap="openParentPanel">🔒 家长设置 ›</view>
      <view class="footer-tip">数据保存在本机，换设备不会同步哦</view>
    </view>

    <view v-if="showProfileForm" class="mask" :style="themeStyle" @tap="closeProfileForm">
      <view class="modal" @tap.stop="noop">
        <view class="modal-title">编辑个人资料</view>

        <scroll-view class="modal-body" scroll-y>
        <view class="form-row">
          <view class="form-label">昵称</view>
          <input class="form-input" :value="profileForm.name" @input="onNameInput" placeholder="请输入昵称" maxlength="16" cursor-spacing="20" />
        </view>

        <view class="form-row">
          <view class="form-label">选择头像</view>
          <view class="avatar-custom">
            <image v-if="profileForm.avatarImage" class="avatar-custom-img" :src="profileForm.avatarImage" mode="aspectFill" />
            <view v-else class="avatar-custom-emoji">{{profileForm.avatar}}</view>
            <view class="avatar-custom-actions">
              <view class="avatar-upload-btn" @tap="chooseAvatarImage">📷 上传自定义头像</view>
              <view v-if="profileForm.avatarImage" class="avatar-clear-btn" @tap="clearAvatarImage">恢复表情头像</view>
            </view>
          </view>
          <view class="emoji-grid">
            <view :class="['emoji-item', profileForm.avatar === item && !profileForm.avatarImage ? 'active' : '']" v-for="item in avatarOptions" :key="item" :data-emoji="item" @tap="pickAvatar">{{item}}</view>
          </view>
        </view>

        <view class="form-row">
          <view class="form-label">个性签名</view>
          <input class="form-input" :value="profileForm.signature" @input="onSignatureInput" placeholder="写一句个性签名吧" maxlength="40" cursor-spacing="20" />
        </view>

        </scroll-view>

        <view class="modal-actions">
          <view class="btn btn-ghost" @tap="closeProfileForm">取消</view>
          <view class="btn btn-primary" @tap="saveProfile">保存</view>
        </view>
      </view>
    </view>

    <view v-if="showBadgeList" class="mask" :style="themeStyle" @tap="closeBadgeList">
      <view class="modal" @tap.stop="noop">
        <view class="modal-title">我的成就（{{unlockedBadgeCount}} / {{badges.length}}）</view>
        <scroll-view class="modal-body" scroll-y>
          <view class="badge-category" v-for="cat in badgeCategories" :key="cat">
            <view class="badge-category-title">{{cat}}</view>
            <view class="badge-grid card">
              <view :class="['badge-item', item.unlocked ? '' : 'locked']" v-for="item in badgesByCategory(cat)" :key="item.id">
                <view class="badge-icon">{{item.icon}}</view>
                <view class="badge-name">{{item.name}}</view>
                <view class="badge-desc">{{item.desc}}</view>
                <view v-if="item.unlocked" class="badge-status">已解锁 · ⭐ {{item.reward}}</view>
                <view v-else class="badge-reward">解锁可得 ⭐ {{item.reward}}</view>
              </view>
            </view>
          </view>
        </scroll-view>
        <view class="modal-actions">
          <view class="btn btn-ghost" @tap="closeBadgeList">关闭</view>
        </view>
      </view>
    </view>

    <view v-if="showParentPanel" class="mask" :style="themeStyle" @tap="closeParentPanel">
      <view class="modal" @tap.stop="noop">
        <view class="modal-title">家长设置</view>
        <scroll-view class="modal-body" scroll-y>
          <view class="setting-list card">
            <view class="setting-item" @tap="onParentAction('reminder')">
              <view class="setting-main">
                <view class="setting-title">打卡提醒</view>
                <view class="setting-sub">{{reminderSummary}}</view>
              </view>
              <view class="setting-arrow">›</view>
            </view>
            <view class="setting-item" @tap="onParentAction('changePin')">
              <view class="setting-main">
                <view class="setting-title">修改家长密码</view>
                <view class="setting-sub">规则修改、补卡与备份需验证</view>
              </view>
              <view class="setting-arrow">›</view>
            </view>
            <view class="setting-item" @tap="onParentAction('export')">
              <view class="setting-main">
                <view class="setting-title">导出备份</view>
                <view class="setting-sub">保存全部数据，换机可恢复</view>
              </view>
              <view class="setting-arrow">›</view>
            </view>
            <view class="setting-item" @tap="onParentAction('import')">
              <view class="setting-main">
                <view class="setting-title">导入备份</view>
                <view class="setting-sub">从备份内容恢复全部数据</view>
              </view>
              <view class="setting-arrow">›</view>
            </view>
            <view class="setting-item danger" @tap="onParentAction('reset')">
              <view class="setting-main">
                <view class="setting-title">重置数据</view>
                <view class="setting-sub">清空任务、奖励、星星和记录</view>
              </view>
              <view class="setting-arrow">›</view>
            </view>
          </view>
          <view class="parent-panel-tip">修改任务奖励、补卡、备份与重置均需家长密码</view>
        </scroll-view>
        <view class="modal-actions">
          <view class="btn btn-ghost" @tap="closeParentPanel">关闭</view>
        </view>
      </view>
    </view>

    <view v-if="showReminderForm" class="mask" :style="themeStyle" @tap="closeReminderForm">
      <view class="modal reminder-modal" @tap.stop="noop">
        <view class="modal-title">打卡提醒</view>
        <scroll-view class="modal-body" scroll-y>
          <view class="form-row reminder-switch-row">
            <view class="form-label reminder-switch-label">开启提醒</view>
            <switch :checked="reminderForm.enabled" @change="onReminderSwitch" :color="primaryColor" />
          </view>
          <view class="import-warn">开启后，每天 19:00 若还有未完成任务会提醒一次；需保持应用在后台运行</view>
        </scroll-view>
        <view class="modal-actions">
          <view class="btn btn-ghost" @tap="closeReminderForm">取消</view>
          <view class="btn btn-primary" @tap="saveReminderForm">保存</view>
        </view>
      </view>
    </view>

    <view v-if="showImportForm" class="mask" :style="themeStyle" @tap="closeImportForm">
      <view class="modal" @tap.stop="noop">
        <view class="modal-title">导入备份</view>
        <scroll-view class="modal-body" scroll-y>
          <view class="form-row">
            <view class="form-label">粘贴备份内容（JSON）</view>
            <textarea class="import-input" maxlength="-1" :value="importText" @input="onImportInput" placeholder="将导出的备份内容粘贴到这里" cursor-spacing="20"></textarea>
          </view>
          <view v-if="importError" class="import-error">{{importError}}</view>
          <view v-if="canPickFile()" class="pick-file-btn" @tap="pickBackupFile">📂 从备份文件选择</view>
          <view class="import-warn">导入会覆盖当前全部数据和家长密码，建议先导出备份</view>
        </scroll-view>
        <view class="modal-actions">
          <view class="btn btn-ghost" @tap="closeImportForm">取消</view>
          <view class="btn btn-primary" @tap="doImport">导入并覆盖</view>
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

function pad2(n) {
  return n < 10 ? '0' + n : '' + n
}

function dateStamp() {
  const d = new Date()
  return '' + d.getFullYear() + pad2(d.getMonth() + 1) + pad2(d.getDate())
}

function todayKey() {
  const d = new Date()
  const m = d.getMonth() + 1
  const day = d.getDate()
  return d.getFullYear() + '-' + (m < 10 ? '0' + m : m) + '-' + (day < 10 ? '0' + day : day)
}

export default {
  components: { ParentGate },
  mixins: [themeMixin],
  data() {
    return {
      gateVisible: false,
      themeId: 'orange',
      themes: theme.getThemes(),
      stars: 0,
      stat: { totalEarned: 0, redeemCount: 0 },
      checkinDays: 0,
      streak: 0,
      records: [],
      profile: { name: '', avatar: '', avatarImage: '', signature: '' },
      badges: [],
      badgeCategories: store.getBadgeCategories(),
      unlockedBadgeCount: 0,
      showBadgeList: false,
      primaryColor: theme.getTheme().primary,
      showReminderForm: false,
      reminderForm: { enabled: true },
      reminderSummary: '已开启',
      showProfileForm: false,
      showParentPanel: false,
      showImportForm: false,
      importText: '',
      importError: '',
      showConfirm: false,
      confirmInfo: { title: '', content: '', confirmText: '确定', danger: false },
      profileForm: { name: '', avatar: '', avatarImage: '', signature: '' },
      avatarOptions: ['🧒', '👦', '👧', '🦸', '🧑‍🎓', '🐻', '🐼', '🦊', '🐯', '🦁', '🐸', '🐨'],
      dailyStats: []
    }
  },
  onShow() {
    this.refresh()
  },
  methods: {
    refresh() {
      this.themeStyle = theme.getThemeStyle()
      theme.applySystemTheme()
      this.themeId = theme.getTheme().id
      const stat = store.getStat()
      this.stars = store.getStars()
      this.stat = stat
      this.checkinDays = stat.dates.length
      this.streak = store.calcStreak()
      this.records = store.getRecords().slice(0, 60)
      this.profile = store.getProfile()
      this.badges = store.calcBadges()
      let unlocked = 0
      this.badges.forEach(function (b) {
        if (b.unlocked) unlocked++
      })
      this.unlockedBadgeCount = unlocked
      this.primaryColor = theme.getTheme().primary
      const rem = store.getReminder()
      this.reminderSummary = rem.enabled ? '已开启' : '已关闭'

      const stats = store.getDailyStats(7)
      let max = 0
      stats.forEach(function (s) {
        if (s.earned > max) max = s.earned
      })
      const today = todayKey()
      stats.forEach(function (s) {
        s.barHeight = Math.round((s.earned / (max || 1)) * 150) + 6
        s.label = s.date === today ? '今天' : s.date.slice(5).replace('-', '/')
      })
      this.dailyStats = stats
    },
    onSelectTheme(e) {
      const id = e.currentTarget.dataset.id
      const t = theme.applyTheme(id)
      this.themeId = t.id
      this.themeStyle = theme.getThemeStyle(t)
      this.primaryColor = t.primary
      uni.showToast({ title: '已切换「' + t.name + '」', icon: 'none' })
    },
    editProfile() {
      this.profileForm = {
        name: this.profile.name,
        avatar: this.profile.avatar,
        avatarImage: this.profile.avatarImage || '',
        signature: this.profile.signature
      }
      this.showProfileForm = true
    },
    closeProfileForm() {
      this.showProfileForm = false
    },
    noop() {},
    onNameInput(e) {
      this.profileForm.name = e.detail.value
    },
    onSignatureInput(e) {
      this.profileForm.signature = e.detail.value
    },
    pickAvatar(e) {
      this.profileForm.avatar = e.currentTarget.dataset.emoji
      this.profileForm.avatarImage = ''
    },
    chooseAvatarImage() {
      const self = this
      uni.chooseImage({
        count: 1,
        sizeType: ['compressed'],
        sourceType: ['album', 'camera'],
        success(res) {
          const src = res.tempFilePaths[0]
          uni.compressImage({
            src: src,
            quality: 70,
            success(compressed) {
              self.saveAvatarFile(compressed.tempFilePath || src)
            },
            fail() {
              self.saveAvatarFile(src)
            }
          })
        }
      })
    },
    saveAvatarFile(src) {
      const self = this
      const oldPath = this.profileForm.avatarImage
      uni.saveFile({
        tempFilePath: src,
        success(res) {
          self.profileForm.avatarImage = res.savedFilePath
          if (oldPath && oldPath !== res.savedFilePath) {
            uni.removeSavedFile({ filePath: oldPath, fail() {} })
          }
        },
        fail() {
          uni.showToast({ title: '图片保存失败', icon: 'none' })
        }
      })
    },
    clearAvatarImage() {
      this.profileForm.avatarImage = ''
    },
    saveProfile() {
      const name = String(this.profileForm.name || '').trim()
      if (!name) {
        uni.showToast({ title: '请输入昵称', icon: 'none' })
        return
      }
      store.saveProfile({
        name: name,
        avatar: this.profileForm.avatar,
        avatarImage: this.profileForm.avatarImage || '',
        signature: String(this.profileForm.signature || '').trim()
      })
      this.showProfileForm = false
      this.refresh()
      uni.showToast({ title: '已保存', icon: 'success' })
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
    canUndo(item) {
      return store.canUndo(item)
    },
    onUndo(e) {
      const id = e.currentTarget.dataset.id
      this.openConfirm({
        title: '撤销记录',
        content: '撤销后将回退本次星星变动，确定吗？',
        confirmText: '撤销'
      }, () => {
        const res = store.undoRecord(id)
        uni.showToast({ title: res.ok ? '已撤销' : res.msg, icon: 'none' })
        this.refresh()
      })
    },
    onGateVisible(visible) {
      this.gateVisible = visible
    },
    openBadgeList() {
      this.showBadgeList = true
    },
    closeBadgeList() {
      this.showBadgeList = false
    },
    badgesByCategory(cat) {
      return this.badges.filter(function (b) {
        return b.category === cat
      })
    },
    openParentPanel() {
      this.showParentPanel = true
    },
    closeParentPanel() {
      this.showParentPanel = false
    },
    onParentAction(action) {
      this.showParentPanel = false
      if (action === 'reminder') this.openReminderForm()
      else if (action === 'changePin') this.onChangePin()
      else if (action === 'export') this.onExport()
      else if (action === 'import') this.onImport()
      else if (action === 'reset') this.onReset()
    },
    openReminderForm() {
      this.reminderForm = { enabled: store.getReminder().enabled }
      this.showReminderForm = true
    },
    closeReminderForm() {
      this.showReminderForm = false
    },
    onReminderSwitch(e) {
      this.reminderForm.enabled = e.detail.value
    },
    saveReminderForm() {
      store.saveReminder({
        enabled: this.reminderForm.enabled,
        lastNotifyDate: ''
      })
      this.showReminderForm = false
      this.refresh()
      uni.showToast({ title: this.reminderForm.enabled ? '提醒已开启' : '提醒已关闭', icon: 'none' })
    },
    onChangePin() {
      this.$refs.gate.request(() => {
        this.$refs.gate.setupPin()
      })
    },
    onExport() {
      this.$refs.gate.request(() => {
        const json = JSON.stringify(store.exportData())
        this.exportBackup(json)
      })
    },
    exportBackup(json) {
      const self = this
      const fs = uni.getFileSystemManager && uni.getFileSystemManager()
      const base = uni.env && uni.env.USER_DATA_PATH
      if (fs && base) {
        const filePath = base + '/starcheck-backup-' + dateStamp() + '.json'
        fs.writeFile({
          filePath: filePath,
          data: json,
          encoding: 'utf8',
          success() {
            if (uni.shareWithSystem) {
              uni.shareWithSystem({
                filePath: filePath,
                fail() { self.copyBackup(json) }
              })
            } else {
              self.copyBackup(json)
            }
          },
          fail() { self.copyBackup(json) }
        })
      } else {
        this.copyBackup(json)
      }
    },
    copyBackup(json) {
      uni.setClipboardData({
        data: json,
        success() {
          uni.showToast({ title: '备份已复制到剪贴板，请粘贴保存', icon: 'none', duration: 2500 })
        },
        fail() {
          uni.showToast({ title: '备份生成失败', icon: 'none' })
        }
      })
    },
    onImport() {
      this.$refs.gate.request(() => {
        this.importText = ''
        this.importError = ''
        this.showImportForm = true
      })
    },
    closeImportForm() {
      this.showImportForm = false
    },
    onImportInput(e) {
      this.importText = e.detail.value
      this.importError = ''
    },
    canPickFile() {
      return !!(uni.chooseFile && uni.getFileSystemManager)
    },
    pickBackupFile() {
      const self = this
      uni.chooseFile({
        count: 1,
        type: 'file',
        extension: ['.json'],
        success(res) {
          const path = res.tempFilePaths && res.tempFilePaths[0]
          if (!path) return
          uni.getFileSystemManager().readFile({
            filePath: path,
            encoding: 'utf8',
            success(fileRes) {
              self.importText = fileRes.data
              self.importError = ''
            },
            fail() {
              uni.showToast({ title: '读取备份文件失败', icon: 'none' })
            }
          })
        }
      })
    },
    doImport() {
      const text = String(this.importText || '').trim()
      if (!text) {
        this.importError = '请先粘贴或选择备份内容'
        return
      }
      const res = store.importData(text)
      if (!res.ok) {
        this.importError = res.msg
        return
      }
      this.showImportForm = false
      this.refresh()
      uni.showToast({ title: '备份已恢复', icon: 'success' })
    },
    onReset() {
      this.$refs.gate.request(() => {
        this.openConfirm({
          title: '重置数据',
          content: '将清空所有任务、奖励、星星和记录，恢复初始状态，确定吗？',
          confirmText: '重置',
          danger: true
        }, () => {
          store.resetAll()
          this.refresh()
          uni.showToast({ title: '已重置', icon: 'success' })
        })
      })
    }
  }
}
</script>

<style scoped>
.profile-hero {
  text-align: center;
  padding: 36rpx 32rpx 40rpx;
  position: relative;
}

.avatar {
  font-size: 80rpx;
  line-height: 1;
}

.avatar-img {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  display: block;
  margin: 0 auto;
  background: var(--soft);
}

.avatar-custom {
  display: flex;
  align-items: center;
  margin-bottom: 20rpx;
}

.avatar-custom-img,
.avatar-custom-emoji {
  width: 88rpx;
  height: 88rpx;
  border-radius: 50%;
  background: var(--tint);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 52rpx;
  flex-shrink: 0;
}

.avatar-custom-actions {
  margin-left: 20rpx;
  display: flex;
  flex-direction: column;
}

.avatar-upload-btn,
.avatar-clear-btn {
  font-size: 24rpx;
  color: var(--primary-dark);
  font-weight: 600;
  padding: 8rpx 0;
}

.avatar-clear-btn {
  color: #a0a4ab;
  font-weight: 400;
  font-size: 22rpx;
}

.nickname {
  font-size: 34rpx;
  font-weight: 700;
  margin-top: 12rpx;
}

.signature {
  margin-top: 8rpx;
  max-width: 90%;
  margin-left: auto;
  margin-right: auto;
  word-break: break-all;
}

.edit-hint {
  font-size: 20rpx;
  opacity: 0.75;
  margin-top: 16rpx;
}

.stat-grid {
  display: flex;
  flex-wrap: wrap;
  margin-top: -8rpx;
  padding: 28rpx 0;
}

.stat-item {
  width: 25%;
  text-align: center;
  border-right: 1rpx solid #f2f3f5;
  box-sizing: border-box;
}

.stat-item:last-child {
  border-right: none;
}

.stat-num {
  font-size: 42rpx;
  font-weight: 800;
  color: var(--primary-dark);
  line-height: 1.1;
}

.stat-label {
  font-size: 22rpx;
  color: #a0a4ab;
  margin-top: 10rpx;
}

.theme-list {
  display: flex;
  flex-wrap: wrap;
  padding: 16rpx;
}

.theme-item {
  width: 20%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16rpx 4rpx;
  box-sizing: border-box;
  border-radius: 16rpx;
  position: relative;
}

.theme-item.active {
  background: var(--tint);
}

.theme-dot {
  width: 56rpx;
  height: 56rpx;
  border-radius: 50%;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.12);
}

.theme-name {
  font-size: 22rpx;
  color: #747d8c;
  margin-top: 10rpx;
}

.theme-item.active .theme-name {
  color: var(--primary-dark);
  font-weight: 600;
}

.theme-check {
  position: absolute;
  top: 8rpx;
  right: 14rpx;
  font-size: 22rpx;
  color: var(--primary-dark);
  font-weight: 700;
}

.chart-card {
  display: flex;
  align-items: flex-end;
  justify-content: space-around;
  padding: 24rpx 12rpx 20rpx;
}

.chart-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
}

.chart-value {
  font-size: 22rpx;
  color: var(--primary-dark);
  font-weight: 700;
  height: 32rpx;
}

.chart-bar-wrap {
  height: 180rpx;
  display: flex;
  align-items: flex-end;
}

.chart-bar {
  width: 40rpx;
  background: linear-gradient(180deg, var(--grad-start), var(--grad-end));
  border-radius: 12rpx 12rpx 0 0;
  min-height: 6rpx;
}

.chart-label {
  font-size: 20rpx;
  color: #a0a4ab;
  margin-top: 12rpx;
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

.record-stars {
  font-size: 28rpx;
  font-weight: 700;
  color: #2e9b6f;
}

.record-stars.minus {
  color: #e05a5a;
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

.setting-list {
  padding: 4rpx 24rpx;
}

.setting-item {
  display: flex;
  align-items: center;
  padding: 24rpx 0;
  border-bottom: 1rpx solid #f4f4f6;
}

.setting-item:last-child {
  border-bottom: none;
}

.setting-main {
  flex: 1;
}

.setting-title {
  font-size: 28rpx;
  font-weight: 600;
  color: #2f3542;
}

.setting-item.danger .setting-title {
  color: #e05a5a;
}

.setting-sub {
  font-size: 22rpx;
  color: #a0a4ab;
  margin-top: 6rpx;
}

.setting-arrow {
  font-size: 36rpx;
  color: #c8ccd2;
  margin-left: 16rpx;
}

.badge-category {
  margin-bottom: 32rpx;
}

.badge-category-title {
  font-size: 26rpx;
  font-weight: 700;
  color: var(--primary-dark);
  margin: 0 4rpx 12rpx;
}

.badge-grid {
  display: flex;
  flex-wrap: wrap;
  padding: 12rpx 8rpx;
}

.badge-item {
  width: 33.33%;
  text-align: center;
  padding: 20rpx 8rpx;
  box-sizing: border-box;
}

.badge-item.locked {
  opacity: 0.42;
}

.badge-icon {
  font-size: 60rpx;
  line-height: 1.2;
}

.badge-name {
  font-size: 24rpx;
  font-weight: 700;
  color: #2f3542;
  margin-top: 10rpx;
}

.badge-desc {
  font-size: 20rpx;
  color: #a0a4ab;
  margin-top: 6rpx;
}

.badge-status {
  display: inline-block;
  font-size: 18rpx;
  color: var(--primary-dark);
  background: var(--soft);
  padding: 4rpx 12rpx;
  border-radius: 999rpx;
  margin-top: 10rpx;
}

.badge-reward {
  font-size: 18rpx;
  color: var(--primary-dark);
  margin-top: 6rpx;
}

.reminder-modal {
  height: auto;
  max-height: 82vh;
}

.reminder-switch-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.reminder-switch-label {
  margin-bottom: 0;
}

.import-input {
  width: 100%;
  height: 420rpx;
  background: var(--tint);
  border-radius: 16rpx;
  padding: 20rpx 24rpx;
  box-sizing: border-box;
  font-size: 24rpx;
  color: #2f3542;
}

.import-error {
  font-size: 24rpx;
  color: #e05a5a;
  text-align: center;
  margin-top: 16rpx;
}

.pick-file-btn {
  margin-top: 20rpx;
  text-align: center;
  font-size: 26rpx;
  color: var(--primary-dark);
  font-weight: 600;
  padding: 20rpx;
  background: var(--soft);
  border-radius: 16rpx;
}

.import-warn {
  font-size: 22rpx;
  color: #a0a4ab;
  line-height: 1.5;
  margin-top: 24rpx;
}

.parent-entry {
  text-align: center;
  font-size: 24rpx;
  color: #a0a4ab;
  margin-top: 40rpx;
  padding: 12rpx;
}

.parent-panel-tip {
  text-align: center;
  font-size: 22rpx;
  color: #a0a4ab;
  line-height: 1.5;
  margin-top: 24rpx;
}

.footer-tip {
  text-align: center;
  font-size: 28rpx;
  color: #747d8c;
  font-weight: 500;
  line-height: 1.5;
  margin-top: 40rpx;
}
</style>
