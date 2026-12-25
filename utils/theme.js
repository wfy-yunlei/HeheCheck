// 赫赫打卡 - 主题配置

const THEME_KEY = 'starcheck_theme'

const themes = [
  {
    id: 'orange',
    name: '暖阳橙',
    primary: '#ff9a3c',
    primaryDark: '#ef7414',
    gradStart: '#ffc46b',
    gradEnd: '#ff7d45',
    accent: '#ff6b6b',
    bg: '#fff8f1',
    soft: '#ffeedc',
    tint: '#fff7ee',
    iconBg: '#fff2e2',
    glow: 'rgba(255, 190, 100, 0.45)',
    heroShadow: 'rgba(255, 130, 60, 0.32)',
    cardShadow: 'rgba(190, 120, 50, 0.09)',
    bgGlow: 'rgba(255, 195, 120, 0.22)',
  },
  {
    id: 'pink',
    name: '樱花粉',
    primary: '#ff7eb3',
    primaryDark: '#f0558f',
    gradStart: '#ffb3d9',
    gradEnd: '#ff6fa8',
    accent: '#ffb347',
    bg: '#fff5f9',
    soft: '#ffe4ef',
    tint: '#fff0f6',
    iconBg: '#ffeaf3',
    glow: 'rgba(255, 150, 200, 0.45)',
    heroShadow: 'rgba(240, 85, 143, 0.3)',
    cardShadow: 'rgba(180, 90, 130, 0.09)',
    bgGlow: 'rgba(255, 160, 205, 0.22)',
  },
  {
    id: 'blue',
    name: '晴空蓝',
    primary: '#4aa8ff',
    primaryDark: '#2b86e0',
    gradStart: '#7bc8ff',
    gradEnd: '#3b8df5',
    accent: '#5ce1e6',
    bg: '#f2f9ff',
    soft: '#e0f0ff',
    tint: '#eaf5ff',
    iconBg: '#e6f2ff',
    glow: 'rgba(120, 200, 255, 0.45)',
    heroShadow: 'rgba(43, 134, 224, 0.3)',
    cardShadow: 'rgba(60, 120, 190, 0.09)',
    bgGlow: 'rgba(130, 200, 255, 0.22)',
  },
  {
    id: 'green',
    name: '薄荷绿',
    primary: '#3ecf9a',
    primaryDark: '#20ab78',
    gradStart: '#72e3b5',
    gradEnd: '#22b98b',
    accent: '#ffd43b',
    bg: '#f1fbf7',
    soft: '#dff7ec',
    tint: '#e9faf2',
    iconBg: '#e5f8ef',
    glow: 'rgba(110, 225, 175, 0.45)',
    heroShadow: 'rgba(32, 171, 120, 0.3)',
    cardShadow: 'rgba(50, 150, 110, 0.09)',
    bgGlow: 'rgba(120, 225, 180, 0.22)',
  },
  {
    id: 'purple',
    name: '梦幻紫',
    primary: '#a37bff',
    primaryDark: '#8252e6',
    gradStart: '#c9a8ff',
    gradEnd: '#8b5cf6',
    accent: '#ff85c0',
    bg: '#f8f5ff',
    soft: '#eee6ff',
    tint: '#f3edff',
    iconBg: '#f0e9ff',
    glow: 'rgba(180, 150, 255, 0.45)',
    heroShadow: 'rgba(130, 82, 230, 0.32)',
    cardShadow: 'rgba(120, 95, 185, 0.09)',
    bgGlow: 'rgba(185, 155, 255, 0.22)',
  },
  {
    id: 'sunset',
    name: '落日珊瑚',
    primary: '#ff6b6b',
    primaryDark: '#e84855',
    gradStart: '#ffa07a',
    gradEnd: '#ff5e7e',
    accent: '#ffd43b',
    bg: '#fff6f5',
    soft: '#ffe4e1',
    tint: '#fff5f3',
    iconBg: '#ffeae6',
    glow: 'rgba(255, 140, 130, 0.45)',
    heroShadow: 'rgba(232, 72, 85, 0.3)',
    cardShadow: 'rgba(190, 90, 90, 0.09)',
    bgGlow: 'rgba(255, 155, 140, 0.22)',
  },
  {
    id: 'lemon',
    name: '柠檬阳光',
    primary: '#e8a810',
    primaryDark: '#c47d00',
    gradStart: '#f7c948',
    gradEnd: '#ee9000',
    accent: '#51cf66',
    bg: '#fffaf0',
    soft: '#ffebad',
    tint: '#fff7dc',
    iconBg: '#ffedb8',
    glow: 'rgba(245, 185, 50, 0.38)',
    heroShadow: 'rgba(210, 130, 0, 0.3)',
    cardShadow: 'rgba(170, 130, 40, 0.1)',
    bgGlow: 'rgba(255, 205, 80, 0.16)',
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
    ';--accent:' + theme.accent + ';--bg:' + theme.bg + ';--soft:' + theme.soft +
    ';--tint:' + theme.tint + ';--icon-bg:' + theme.iconBg +
    ';--glow:' + theme.glow + ';--hero-shadow:' + theme.heroShadow +
    ';--card-shadow:' + theme.cardShadow + ';--bg-glow:' + theme.bgGlow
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
