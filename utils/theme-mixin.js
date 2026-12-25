// 赫赫打卡 - 页面主题同步 mixin

import theme from '@/utils/theme'

export default {
  data() {
    return {
      themeStyle: theme.getThemeStyle()
    }
  },
  onLoad() {
    this._onThemeChanged = function (t) {
      this.themeStyle = theme.getThemeStyle(t)
      theme.applySystemTheme(t)
    }.bind(this)
    uni.$on('themeChanged', this._onThemeChanged)
  },
  onReady() {
    // 页面就绪后再同步一次系统栏，避免冷启动时设置过早失效
    theme.applySystemTheme()
  },
  onUnload() {
    if (this._onThemeChanged) {
      uni.$off('themeChanged', this._onThemeChanged)
    }
  }
}
