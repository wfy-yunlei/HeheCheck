<template>
  <view v-if="flashes.length || particles.length" class="firework-layer">
    <view
      v-for="item in flashes"
      :key="item.id"
      class="fw-flash"
      :style="{ left: item.x + 'px', top: item.y + 'px', background: item.color, boxShadow: '0 0 18rpx ' + item.color, animationDelay: item.delay + 'ms' }"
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
const SPOTS = [
  { x: 0.26, y: 0.28 },
  { x: 0.74, y: 0.22 },
  { x: 0.50, y: 0.42 },
  { x: 0.22, y: 0.46 }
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
      const count = Math.min(SPOTS.length, Math.max(2, burstCount || 2))
      const stamp = Date.now()
      const particles = []
      const flashes = []
      for (let b = 0; b < count; b++) {
        const cx = w * SPOTS[b].x + (Math.random() - 0.5) * 24
        const cy = h * SPOTS[b].y + (Math.random() - 0.5) * 24
        const delay = b * 170
        flashes.push({
          id: 'fwf_' + stamp + '_' + b,
          x: cx,
          y: cy,
          delay: delay,
          color: COLORS[(stamp + b) % COLORS.length]
        })
        const perBurst = 18
        for (let i = 0; i < perBurst; i++) {
          const angle = (Math.PI * 2 * i) / perBurst + (Math.random() - 0.5) * 0.18
          const radius = 52 + Math.random() * 58
          particles.push({
            id: 'fwp_' + stamp + '_' + b + '_' + i,
            x: cx,
            y: cy,
            tx: Math.cos(angle) * radius,
            ty: Math.sin(angle) * radius,
            gravity: 28 + Math.random() * 26,
            delay: delay,
            duration: 900 + Math.random() * 350,
            color: COLORS[(i + b * 2) % COLORS.length],
            glyph: i % 5 === 0 ? '✨' : '✦',
            size: 14 + Math.floor(Math.random() * 10),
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
          const opacity = elapsed < p.delay ? 0 : (t > 0.65 ? (1 - t) / 0.35 : 1)
          return Object.assign({}, p, {
            dx: p.tx * ease,
            dy: p.ty * ease + p.gravity * t * t,
            scale: 0.6 + 0.6 * (1 - t),
            opacity: opacity
          })
        })
      }, 30)
    },
    stop() {
      if (this._timer) clearInterval(this._timer)
      this._timer = null
      this.particles = []
      this.flashes = []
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
  margin-left: -12px;
  margin-top: -12px;
  text-shadow: 0 0 10px currentColor;
}

.fw-flash {
  position: absolute;
  width: 24rpx;
  height: 24rpx;
  border-radius: 50%;
  margin-left: -6px;
  margin-top: -6px;
  animation: fwFlash 0.6s ease-out both;
}

@keyframes fwFlash {
  0% { transform: scale(0.4); opacity: 0.95; }
  100% { transform: scale(4.5); opacity: 0; }
}
</style>
