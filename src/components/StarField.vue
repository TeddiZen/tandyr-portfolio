<template>
  <canvas ref="canvasRef" class="starfield"></canvas>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const canvasRef = ref(null)

// ===== 可调参数 =====
const LAYERS = 3        // 星星分层数量：远/中/近，层数越多纵深层次感越强
const MAX_SHIFT = 40    // 视差最大偏移量：鼠标移动时星空拉开的幅度，越大动感越强
const EASE = 0.06       // 缓动系数：星空跟随鼠标的“惯性”，数值小更飘、跟随慢；大则跟得干脆
const DRIFT = 0.012     // 星星自身漂移速度：星星自己慢慢游动的快慢，0 就是完全不自己飘
const TWINKLE = 0.18    // 闪烁强度：0 关闭闪烁；越大明暗变化越明显
const DENSITY = 6000    // 星星密度分母：数值越小，星星数量越多；越大星星越少

let ctx, W = 0, H = 0, stars = [], raf = 0, last = 0
let starColor = '#fff'
let reduced = false
const target = { x: 0, y: 0 }
const current = { x: 0, y: 0 }

function buildStars() {
  const count = Math.round((W * H) / DENSITY)
  stars = new Array(count)
  for (let i = 0; i < count; i++) {
    const layer = Math.floor(Math.random() * LAYERS)
    const depth = (layer + 1) / LAYERS
    stars[i] = {
      x: Math.random() * W,
      y: Math.random() * H,
      depth,
      r: depth * 1.1 + Math.random() * 0.6,
      a: 0.2 + depth * 0.45 + Math.random() * 0.35,
      vx: (Math.random() - 0.5) * DRIFT * depth,
      vy: (Math.random() - 0.5) * DRIFT * depth,
      phase: Math.random() * Math.PI * 2
    }
  }
}

function resize() {
  const canvas = canvasRef.value
  if (!canvas) return
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  W = canvas.clientWidth
  H = canvas.clientHeight
  // 宽高为 0 时跳过，防止星星清空
  if (W <= 0 || H <= 0) return

  canvas.width = Math.round(W * dpr)
  canvas.height = Math.round(H * dpr)
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  buildStars()
}

function frame(now) {
  const dt = Math.min((now - last) / 16.67, 3)
  last = now

  current.x += (target.x - current.x) * EASE * dt
  current.y += (target.y - current.y) * EASE * dt

  ctx.clearRect(0, 0, W, H)
  ctx.fillStyle = starColor

  for (const s of stars) {
    s.x += s.vx * dt
    s.y += s.vy * dt
    if (s.x < 0) s.x += W
    else if (s.x >= W) s.x -= W
    if (s.y < 0) s.y += H
    else if (s.y >= H) s.y -= H

    const ox = -current.x * MAX_SHIFT * s.depth
    const oy = -current.y * MAX_SHIFT * s.depth

    let px = (s.x + ox) % W
    if (px < 0) px += W
    let py = (s.y + oy) % H
    if (py < 0) py += H

    const alpha = TWINKLE
      ? s.a * (1 - TWINKLE / 2 + (TWINKLE / 2) * Math.sin(now * 0.001 + s.phase))
      : s.a

    ctx.globalAlpha = alpha
    ctx.beginPath()
    ctx.arc(px, py, s.r, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.globalAlpha = 1

  raf = requestAnimationFrame(frame)
}

function onMove(e) {
  target.x = (e.clientX / window.innerWidth) * 2 - 1
  target.y = (e.clientY / window.innerHeight) * 2 - 1
}
function onLeave() {
  target.x = 0
  target.y = 0
}
function onResize() {
  cancelAnimationFrame(raf)
  resize()
  raf = requestAnimationFrame(frame)
}

onMounted(() => {
  const canvas = canvasRef.value
  if (!canvas) return
  ctx = canvas.getContext('2d')
  starColor =
    getComputedStyle(document.documentElement).getPropertyValue('--star-color').trim() ||
    '#fff'
  reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  const isTouch = window.matchMedia('(pointer: coarse)').matches

  if (!reduced && !isTouch) {
    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
  }
  window.addEventListener('resize', onResize)

  resize()
  last = performance.now()
  raf = requestAnimationFrame(frame)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  window.removeEventListener('mousemove', onMove)
  document.removeEventListener('mouseleave', onLeave)
  window.removeEventListener('resize', onResize)
})
</script>

<style scoped>
.starfield {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  background:
    linear-gradient(
      210deg,
      var(--star-glow-1) 0%,
      var(--star-glow-2) 18%,
      transparent 24%
    ),
    var(--star-bg);


  pointer-events: none;
  z-index: -1;
}
</style>