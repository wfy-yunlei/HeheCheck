<template>
  <view v-if="flashes.length || particles.length" class="firework-layer">
    <view
      v-for="item in flashes"
      :key="item.id"
      class="fw-flash"
      :style="{ left: item.x + 'px', top: item.y + 'px', background: item.color, boxShadow: '0 0 28rpx ' + item.color, animationDelay: item.delay + 'ms' }"
    ></view>
    <view
      v-for="item in particles"
      :key="item.id"
      class="fw-particle"
      :style="{ left: item.x + 'px', top: item.y + 'px', color: item.color, fontSize: item.size + 'px', transform: 'translate(' + item.dx + 'px, ' + item.dy + 'px) scale(' + item.scale + ')', opacity: item.opacity }"
    >{{item.glyph}}</view>
  </view>
</template>

<script>
import sound from '@/utils/firework-sound'

const SPOTS = [
  { x: 0.22, y: 0.24 },
  { x: 0.78, y: 0.20 },
  { x: 0.50, y: 0.34 },
  { x: 0.14, y: 0.44 },
  { x: 0.86, y: 0.42 },
  { x: 0.36, y: 0.52 },
  { x: 0.66, y: 0.50 },
  { x: 0.50, y: 0.18 }
]

const COLORS = ['#ff6b81', '#ffd43b', '#51cf66', '#4dabf7', '#f783ac', '#b197fc', '#ff922b']

export default {
  data() {
    return {
      particles: [],
      flashes: []
    }
  },
  methods: {
    play(burstCount) {
      const info = uni.getSystemInfoSync ? uni.getSystemInfoSync() : {}
      const w = info.windowWidth || 375
      const h = info.windowHeight || 667
      const spread = Math.max(0.9, Math.min(1.6, w / 375))
      const count = Math.min(SPOTS.length, Math.max(5, (burstCount || 2) + 3))
      const stamp = Date.now()
      const particles = []
      const flashes = []
      for (let b = 0; b < count; b++) {
        const cx = w * SPOTS[b].x + (Math.random() - 0.5) * 30
        const cy = h * SPOTS[b].y + (Math.random() - 0.5) * 30
        const delay = b * 340
        flashes.push({
          id: 'fwf_' + stamp + '_' + b,
          x: cx,
          y: cy,
          delay: delay,
          color: COLORS[(stamp + b) % COLORS.length]
        })
        const perBurst = 24
        const baseRadius = (95 + Math.random() * 85) * spread
        for (let i = 0; i < perBurst; i++) {
          const angle = (Math.PI * 2 * i) / perBurst + (Math.random() - 0.5) * 0.16
          const radius = i % 2 === 0 ? baseRadius : baseRadius * 0.55
          particles.push({
            id: 'fwp_' + stamp + '_' + b + '_' + i,
            x: cx,
            y: cy,
            tx: Math.cos(angle) * radius,
            ty: Math.sin(angle) * radius,
            gravity: (50 + Math.random() * 40) * spread,
            delay: delay,
            duration: 1800 + Math.random() * 700,
            phase: Math.random() * Math.PI * 2,
            color: COLORS[(i + b * 2) % COLORS.length],
            glyph: i % 4 === 0 ? '✨' : (i % 7 === 0 ? '⭐' : '✦'),
            size: Math.round((16 + Math.random() * 12) * Math.min(1.4, spread)),
            dx: 0,
            dy: 0,
            scale: 1,
            opacity: 0
          })
        }
      }
      this.stop()
      this.flashes = flashes
      this.particles = particles
      sound.play()
      const start = Date.now()
      let maxEnd = 0
      particles.forEach(function (p) {
        const end = p.delay + p.duration
        if (end > maxEnd) maxEnd = end
      })
      const self = this
      this._timer = setInterval(function () {
        const elapsed = Date.now() - start
        if (elapsed >= maxEnd) {
          self.stop()
          return
        }
        self.particles = particles.map(function (p) {
          const t = Math.min(1, Math.max(0, (elapsed - p.delay) / p.duration))
          const ease = 1 - Math.pow(1 - t, 3)
          const fade = t > 0.55 ? (1 - t) / 0.45 : 1
          const twinkle = 0.85 + 0.15 * Math.sin(elapsed / 90 + p.phase)
          const opacity = elapsed < p.delay ? 0 : fade * twinkle
          return Object.assign({}, p, {
            dx: p.tx * ease,
            dy: p.ty * ease + p.gravity * t * t,
            scale: 0.6 + 0.6 * (1 - t),
            opacity: opacity
          })
        })
      }, 33)
    },
    stop() {
      if (this._timer) clearInterval(this._timer)
      this._timer = null
      this.particles = []
      this.flashes = []
      sound.stop()
    }
  }
}
</script>

<style scoped>
.firework-layer {
  position: fixed;
  left: 0;
  top: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  z-index: 150;
}

.fw-particle {
  position: absolute;
  line-height: 1;
  text-align: center;
  font-weight: 700;
  margin-left: -14px;
  margin-top: -14px;
  text-shadow: 0 0 14px currentColor;
}

.fw-flash {
  position: absolute;
  width: 32rpx;
  height: 32rpx;
  border-radius: 50%;
  margin-left: -8px;
  margin-top: -8px;
  animation: fwFlash 1.1s ease-out both;
}

@keyframes fwFlash {
  0% { transform: scale(0.4); opacity: 0.95; }
  100% { transform: scale(8); opacity: 0; }
}
</style>
