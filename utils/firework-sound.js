// 赫赫打卡 - 成就铃音与星星飞入收集音效
// 优先使用原生 InnerAudioContext 播放打包的 WAV（App / 小程序 / H5 通用），
// 无 uni 原生音频能力时回退到 Web Audio 合成。

const SOUND_SRC = '/static/sound/sparkle.wav'
const STAR_FLY_SRC = '/static/sound/star-fly.wav'
const CHEST_SRC = '/static/sound/chest-open.wav'

// 与 WAV 对应的上行闪亮铃音序列，供 Web Audio 回退使用
const CHIME_NOTES = [
  [0.00, 1046.5], [0.10, 1318.51], [0.20, 1567.98], [0.31, 2093.0],
  [0.42, 2637.02], [0.54, 3135.96], [0.66, 3520.0], [0.78, 3135.96],
  [0.90, 2637.02], [1.02, 2093.0], [1.14, 1760.0], [1.26, 1567.98],
  [1.38, 2093.0], [1.50, 2637.02], [1.62, 3135.96], [1.75, 2349.32],
  [1.88, 2637.02], [2.02, 2093.0], [2.16, 1567.98], [2.32, 2093.0],
  [2.50, 2637.02], [2.70, 3135.96]
]

let ctx = null
const activeNodes = []
const audioInstances = []

function getContext() {
  if (typeof window === 'undefined') return null
  const AC = window.AudioContext || window.webkitAudioContext
  if (!AC) return null
  if (!ctx) {
    try {
      ctx = new AC()
    } catch (e) {
      return null
    }
  }
  if (ctx.state === 'suspended') {
    try {
      ctx.resume()
    } catch (e) {}
  }
  return ctx
}

function track(node) {
  activeNodes.push(node)
  return node
}

function destroyAudio(audio) {
  const idx = audioInstances.indexOf(audio)
  if (idx >= 0) audioInstances.splice(idx, 1)
  try {
    audio.stop()
    audio.destroy()
  } catch (e) {}
}

function playNative(src, volume) {
  if (typeof uni === 'undefined' || typeof uni.createInnerAudioContext !== 'function') return false
  try {
    const audio = uni.createInnerAudioContext()
    audio.src = src
    audio.volume = volume || 0.95
    // iOS 静音拨片下仍可播放铃音
    try {
      audio.obeyMuteSwitch = false
    } catch (e) {}
    audioInstances.push(audio)
    audio.onEnded(function () {
      destroyAudio(audio)
    })
    audio.onError(function () {
      destroyAudio(audio)
    })
    audio.play()
    return true
  } catch (e) {
    return false
  }
}

function playWebAudio(c) {
  const now = c.currentTime + 0.01
  for (let i = 0; i < CHIME_NOTES.length; i++) {
    const at = now + CHIME_NOTES[i][0]
    const freq = CHIME_NOTES[i][1]
    const decay = 0.6
    const gain = track(c.createGain())
    gain.gain.setValueAtTime(0.0001, at)
    gain.gain.linearRampToValueAtTime(0.16, at + 0.004)
    gain.gain.exponentialRampToValueAtTime(0.0001, at + decay)
    gain.connect(c.destination)

    const partials = [1, 2, 3.01]
    const weights = [1, 0.4, 0.16]
    for (let p = 0; p < partials.length; p++) {
      const osc = track(c.createOscillator())
      const partialGain = track(c.createGain())
      osc.type = 'sine'
      osc.frequency.value = freq * partials[p]
      partialGain.gain.value = weights[p]
      osc.connect(partialGain)
      partialGain.connect(gain)
      osc.start(at)
      osc.stop(at + decay)
    }
  }
}

function playWebAudioStarFly(c) {
  const now = c.currentTime + 0.01
  const notes = [[0.04, 1567.98], [0.11, 2093.0], [0.19, 2637.02]]
  for (let i = 0; i < notes.length; i++) {
    const at = now + notes[i][0]
    const freq = notes[i][1]
    const decay = 0.32 + i * 0.06
    const gain = track(c.createGain())
    gain.gain.setValueAtTime(0.0001, at)
    gain.gain.linearRampToValueAtTime(0.2, at + 0.003)
    gain.gain.exponentialRampToValueAtTime(0.0001, at + decay)
    gain.connect(c.destination)
    const osc = track(c.createOscillator())
    osc.type = 'sine'
    osc.frequency.value = freq
    osc.connect(gain)
    osc.start(at)
    osc.stop(at + decay)
  }
}

function play() {
  if (!playNative(SOUND_SRC, 0.95)) {
    const c = getContext()
    if (c) playWebAudio(c)
  }
}

function playStarFly() {
  if (!playNative(STAR_FLY_SRC, 0.9)) {
    const c = getContext()
    if (c) playWebAudioStarFly(c)
  }
}

function playChestOpen() {
  if (!playNative(CHEST_SRC, 0.95)) {
    const c = getContext()
    if (c) playWebAudio(c)
  }
}

function unlock() {
  // 原生 InnerAudioContext 无需提前解锁；仅在 Web Audio 回退路径下预热
  if (typeof uni !== 'undefined' && typeof uni.createInnerAudioContext === 'function') return
  getContext()
}

function stop() {
  while (activeNodes.length) {
    const node = activeNodes.pop()
    try {
      node.stop()
    } catch (e) {}
    try {
      node.disconnect()
    } catch (e) {}
  }
  while (audioInstances.length) destroyAudio(audioInstances[0])
}

module.exports = {
  unlock: unlock,
  play: play,
  playStarFly: playStarFly,
  playChestOpen: playChestOpen,
  stop: stop
}
