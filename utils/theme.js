// 赫赫打卡 - 主题配置

const THEME_KEY = 'starcheck_theme'

const themes = [
  {
    id: 'orange',
    name: '暖阳橙',
    primary: '#ff9f43',
    primaryDark: '#ff7f11',
    gradStart: '#ffb457',
    gradEnd: '#ff8f3c',
    bg: '#fff8f0',
    soft: '#fff0df',
    tint: '#fff7ee',
    iconBg: '#fff3e4',
  },
  {
    id: 'pink',
    name: '樱花粉',
    primary: '#ff7eb3',
    primaryDark: '#f0558f',
    gradStart: '#ffa3c8',
    gradEnd: '#ff6fa5',
    bg: '#fff5f9',
    soft: '#ffe4ef',
    tint: '#fff0f6',
    iconBg: '#ffeaf3',
  },
  {
    id: 'blue',
    name: '晴空蓝',
    primary: '#4aa8ff',
    primaryDark: '#2b86e0',
    gradStart: '#6fc0ff',
    gradEnd: '#3c9bf5',
    bg: '#f2f9ff',
    soft: '#e0f0ff',
    tint: '#eaf5ff',
    iconBg: '#e6f2ff',
  },
  {
    id: 'green',
    name: '薄荷绿',
    primary: '#3ecf9a',
    primaryDark: '#20ab78',
    gradStart: '#63dfb0',
    gradEnd: '#2ec48f',
    bg: '#f1fbf7',
    soft: '#dff7ec',
    tint: '#e9faf2',
    iconBg: '#e5f8ef',
  },
  {
    id: 'purple',
    name: '梦幻紫',
    primary: '#a37bff',
    primaryDark: '#8252e6',
    gradStart: '#bd9cff',
    gradEnd: '#9367f5',
    bg: '#f8f5ff',
    soft: '#eee6ff',
    tint: '#f3edff',
    iconBg: '#f0e9ff',
  },
]

function getThemes() {
  return themes.map(function (t) {
    return Object.assign({}, t)
  })
}

function getTheme() {
  let id = 'orange'
  try {
    const v = uni.getStorageSync(THEME_KEY)
    if (v) id = v
  } catch (e) {}
  for (let i = 0; i < themes.length; i++) {
    if (themes[i].id === id) return Object.assign({}, themes[i])
  }
  return Object.assign({}, themes[0])
}

function getThemeStyle(t) {
  const theme = t || getTheme()
  return '--primary:' + theme.primary + ';--primary-dark:' + theme.primaryDark +
    ';--grad-start:' + theme.gradStart + ';--grad-end:' + theme.gradEnd +
    ';--bg:' + theme.bg + ';--soft:' + theme.soft +
    ';--tint:' + theme.tint + ';--icon-bg:' + theme.iconBg
}

function saveTheme(id) {
  let target = themes[0]
  for (let i = 0; i < themes.length; i++) {
    if (themes[i].id === id) {
      target = themes[i]
      break
    }
  }
  try {
    uni.setStorageSync(THEME_KEY, target.id)
  } catch (e) {}
  return Object.assign({}, target)
}

function applySystemTheme(t) {
  const theme = t || getTheme()
  try {
    uni.setNavigationBarColor({
      backgroundColor: theme.primary,
      frontColor: '#ffffff',
    })
    uni.setBackgroundColor({
      backgroundColor: theme.bg,
      backgroundColorTop: theme.bg,
      backgroundColorBottom: theme.bg,
    })
    uni.setTabBarStyle({
      color: '#a0a4ab',
      selectedColor: theme.primaryDark,
      backgroundColor: '#ffffff',
      borderStyle: 'white',
    })
  } catch (e) {}
}

function applyTheme(id) {
  const theme = saveTheme(id)
  applySystemTheme(theme)
  // 同步通知所有已创建的页面，避免切 tab 时先渲染旧主题再闪成新主题
  if (uni.$emit) uni.$emit('themeChanged', theme)
  return theme
}

module.exports = {
  getThemes: getThemes,
  getTheme: getTheme,
  getThemeStyle: getThemeStyle,
  saveTheme: saveTheme,
  applySystemTheme: applySystemTheme,
  applyTheme: applyTheme,
}
