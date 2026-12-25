<script>
import theme from '@/utils/theme'
import reminder from '@/utils/reminder'

function syncSystemTheme() {
  theme.applySystemTheme()
  // 冷启动时原生导航栏/tabBar API 可能早于页面就绪，补一次延迟同步
  setTimeout(function () {
    theme.applySystemTheme()
  }, 200)
}

export default {
  onLaunch() {
    syncSystemTheme()
    this._reminderTimer = setInterval(function () {
      reminder.checkAndNotify()
    }, 60000)
  },
  onShow() {
    syncSystemTheme()
    reminder.checkAndNotify()
  }
}
</script>

<style>
page {
  --primary: #ff9f43;
  --primary-dark: #ff7f11;
  --grad-start: #ffb457;
  --grad-end: #ff8f3c;
  --bg: #fff8f0;
  --soft: #fff0df;
  --tint: #fff7ee;
  --icon-bg: #fff3e4;
  background-color: var(--bg);
  font-size: 28rpx;
  color: #2f3542;
  font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Microsoft YaHei", sans-serif;
}

.page {
  min-height: 100vh;
  padding: 24rpx 24rpx 40rpx;
  box-sizing: border-box;
}

.hero {
  background: linear-gradient(135deg, var(--grad-start) 0%, var(--grad-end) 100%);
  border-radius: 28rpx;
  padding: 36rpx 32rpx;
  color: #fff;
  box-shadow: 0 12rpx 28rpx rgba(255, 143, 60, 0.24);
}

.hero-title {
  font-size: 36rpx;
  font-weight: 700;
  line-height: 1.3;
}

.hero-sub {
  font-size: 24rpx;
  opacity: 0.9;
  margin-top: 8rpx;
}

.section {
  margin-top: 32rpx;
}

.section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 0 4rpx 20rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: 700;
  color: #2f3542;
}

.section-action {
  font-size: 26rpx;
  color: var(--primary-dark);
}

.card {
  background: #fff;
  border-radius: 24rpx;
  box-shadow: 0 6rpx 20rpx rgba(120, 80, 30, 0.06);
}

.empty {
  text-align: center;
  color: #a0a4ab;
  padding: 64rpx 0;
  font-size: 26rpx;
}

.muted {
  color: #a0a4ab;
}

/* 弹窗 */
.mask {
  position: fixed;
  left: 0;
  top: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.45);
  z-index: 100;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
}

.modal {
  width: 100%;
  height: 82vh;
  max-height: 82vh;
  display: flex;
  flex-direction: column;
  background: #fff;
  border-radius: 32rpx 32rpx 0 0;
  padding: 36rpx 32rpx 48rpx;
  padding-bottom: calc(48rpx + env(safe-area-inset-bottom));
  box-sizing: border-box;
}

.modal-body {
  flex: 1;
  height: 0;
  min-height: 0;
}

.modal-title {
  flex-shrink: 0;
  font-size: 34rpx;
  font-weight: 700;
  text-align: center;
  margin-bottom: 32rpx;
}

.form-row {
  margin-bottom: 28rpx;
}

.form-label {
  font-size: 26rpx;
  color: #747d8c;
  margin-bottom: 12rpx;
}

.form-input {
  width: 100%;
  height: 88rpx;
  background: var(--tint);
  border-radius: 16rpx;
  padding: 0 24rpx;
  box-sizing: border-box;
  font-size: 30rpx;
  color: #2f3542;
}

.emoji-grid {
  display: flex;
  flex-wrap: wrap;
}

.emoji-item {
  width: 84rpx;
  height: 84rpx;
  line-height: 84rpx;
  text-align: center;
  font-size: 40rpx;
  background: var(--tint);
  border-radius: 16rpx;
  margin: 0 16rpx 16rpx 0;
  border: 4rpx solid transparent;
}

.emoji-item.active {
  border-color: var(--primary);
  background: var(--soft);
}

.modal-actions {
  flex-shrink: 0;
  display: flex;
  gap: 20rpx;
  margin-top: 36rpx;
}

.btn {
  flex: 1;
  height: 88rpx;
  line-height: 88rpx;
  text-align: center;
  border-radius: 20rpx;
  font-size: 30rpx;
  font-weight: 600;
}

.btn-ghost {
  background: #f1f2f6;
  color: #747d8c;
}

.btn-primary {
  background: linear-gradient(135deg, var(--grad-start), var(--grad-end));
  color: #fff;
  box-shadow: 0 8rpx 18rpx rgba(255, 143, 60, 0.24);
}

.btn-danger {
  background: #e05a5a;
  color: #fff;
}

/* 通用确认弹窗 */
.mask.center {
  justify-content: center;
  align-items: center;
}

.confirm-modal {
  width: 600rpx;
  background: #fff;
  border-radius: 32rpx;
  overflow: hidden;
  box-shadow: 0 20rpx 60rpx rgba(0, 0, 0, 0.16);
}

.confirm-head {
  background: linear-gradient(135deg, var(--grad-start), var(--grad-end));
  padding: 36rpx 32rpx 32rpx;
  text-align: center;
  color: #fff;
}

.confirm-emoji {
  font-size: 64rpx;
  line-height: 1.2;
}

.confirm-title {
  font-size: 34rpx;
  font-weight: 700;
  margin-top: 8rpx;
}

.confirm-body {
  padding: 40rpx 36rpx 36rpx;
}

.confirm-content {
  font-size: 28rpx;
  color: #2f3542;
  line-height: 1.6;
  text-align: center;
}
</style>
