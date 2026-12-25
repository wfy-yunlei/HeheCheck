<template>
  <view v-if="active" class="chest-effect-layer">
    <view class="ce-glow" :style="{ opacity: glowOpacity }"></view>
    <view class="ce-rays" :style="{ opacity: glowOpacity }">
      <view v-for="i in 12" :key="i" class="ce-ray" :style="{ transform: 'rotate(' + ((i - 1) * 30) + 'deg)' }"></view>
    </view>
    <view class="ce-ring" :style="{ transform: 'scale(' + ringScale + ')', opacity: ringOpacity }"></view>
    <view
      v-for="item in particles"
      :key="item.id"
      class="ce-particle"
      :style="{ left: item.x + 'px', top: item.y + 'px', color: item.color, fontSize: item.size + 'px', transform: 'translate(' + item.dx + 'px, ' + item.dy + 'px) scale(' + item.scale + ') rotate(' + item.rotate + 'deg)', opacity: item.opacity }"
    >{{item.glyph}}</view>
  </view>
</template>

<script>
const COLORS = ['#ffd43b', '#ffe066', '#ffb703', '#fff3bf', '#f59f00', '#ffec99']
const GLYPHS = ['✨', '⭐', '✦', '🌟', '✨', '💰']

export default {
  data() {
    return {
      active: false,
      particles: [],
      glowOpacity: 0,
      ringScale: 0.3,
      ringOpacity: 0
    }
  },
  methods: {
    play() {
      const info = uni.getSystemInfoSync ? uni.getSystemInfoSync() : {}
      const w = info.windowWidth || 375
      const h = info.windowHeight || 667
      const spread = Math.max(0.9, Math.min(1.8, w / 375))
      const cx = w / 2
      const cy = h * 0.38
      const stamp = Date.now()
      const particles = []
      for (let i = 0; i < 36; i++) {
        const angle = (Math.PI * 2 * i) / 36 + (Math.random() - 0.5) * 0.24
        const radius = (90 + Math.random() * 170) * spread
        particles.push({
          id: 'cep_' + stamp + '_' + i,
          x: cx,
          y: cy,
          tx: Math.cos(angle) * radius,
          ty: Math.sin(angle) * radius,
          gravity: (45 + Math.random() * 70) * spread,
          delay: Math.random() * 260,
          duration: 1400 + Math.random() * 800,
          phase: Math.random() * Math.PI * 2,
          color: COLORS[i % COLORS.length],
          glyph: GLYPHS[i % GLYPHS.length],
          spin: i % 2 === 0 ? 180 : -180,
          size: Math.round((16 + Math.random() * 16) * Math.min(1.4, spread)),
          dx: 0,
          dy: 0,
          scale: 1,
          rotate: 0,
          opacity: 0
        })
      }
      this.stop()
      this.active = true
      this.particles = particles
      const start = Date.now()
      let maxEnd = 0
      particles.forEach(function (p) {
        const end = p.delay + p.duration
        if (end > maxEnd) maxEnd = end
      })
      const self = this
      this._timer = setInterval(function () {
        const elapsed = Date.now() - start
        if (elapsed >= maxEnd + 200) {
          self.stop()
          return
        }
        const glowT = Math.min(1, elapsed / 400)
        self.glowOpacity = elapsed < 1600 ? (0.5 + 0.5 * Math.sin(elapsed / 180)) * glowT : Math.max(0, 1 - (elapsed - 1600) / 600)
        const ringT = Math.min(1, elapsed / 1200)
        const ease = 1 - Math.pow(1 - ringT, 3)
        self.ringScale = 0.3 + ease * 3.4
        self.ringOpacity = ringT < 1 ? 1 - ringT : 0
        self.particles = particles.map(function (p) {
          const t = Math.min(1, Math.max(0, (elapsed - p.delay) / p.duration))
          const e = 1 - Math.pow(1 - t, 3)
          const fade = t > 0.55 ? (1 - t) / 0.45 : 1
          const twinkle = 0.8 + 0.2 * Math.sin(elapsed / 70 + p.phase)
          return Object.assign({}, p, {
            dx: p.tx * e,
            dy: p.ty * e + p.gravity * t * t,
            scale: 0.7 + 0.5 * (1 - t),
            rotate: p.spin * t,
            opacity: elapsed < p.delay ? 0 : fade * twinkle
          })
        })
      }, 33)
    },
    stop() {
      if (this._timer) clearInterval(this._timer)
      this._timer = null
      this.active = false
      this.particles = []
      this.glowOpacity = 0
      this.ringOpacity = 0
    }
  }
}
</script>

<style scoped>
.chest-effect-layer {
  position: fixed;
  left: 0;
  top: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 160;
}

.ce-glow {
  position: absolute;
  left: 50%;
  top: 38%;
  width: 600rpx;
  height: 600rpx;
  margin-left: -300rpx;
  margin-top: -300rpx;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 240, 160, 0.95) 0%, rgba(255, 196, 40, 0.55) 38%, rgba(255, 180, 0, 0) 72%);
}

.ce-rays {
  position: absolute;
  left: 50%;
  top: 38%;
  width: 0;
  height: 0;
  animation: ceSpin 5s linear infinite;
}

.ce-ray {
  position: absolute;
  left: -12rpx;
  top: -780rpx;
  width: 24rpx;
  height: 780rpx;
  transform-origin: 12rpx 780rpx;
  background: linear-gradient(180deg, rgba(255, 230, 120, 0) 0%, rgba(255, 215, 80, 0.45) 55%, rgba(255, 245, 190, 0.85) 100%);
}

@keyframes ceSpin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.ce-ring {
  position: absolute;
  left: 50%;
  top: 38%;
  width: 200rpx;
  height: 200rpx;
  margin-left: -100rpx;
  margin-top: -100rpx;
  border-radius: 50%;
  border: 6rpx solid #ffe066;
  box-shadow: 0 0 40rpx rgba(255, 212, 59, 0.9);
}

.ce-particle {
  position: absolute;
  line-height: 1;
  text-align: center;
  font-weight: 700;
  margin-left: -14px;
  margin-top: -14px;
  text-shadow: 0 0 12px rgba(255, 212, 59, 0.95);
}
</style>
