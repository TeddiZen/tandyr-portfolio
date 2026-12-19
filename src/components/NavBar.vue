<template>
  <!-- 桌面端：灵动岛胶囊 -->
  <nav class="navbar">
    <div class="island">
      <router-link to="/" class="brand">Tandyr</router-link>

      <!-- 桌面端横向导航 -->
      <div ref="linksRef" class="links">
        <!-- 滑动高光：跟随当前激活的导航项移动 -->
        <span
          class="link-indicator"
          :class="{ ready: indicatorReady }"
          :style="indicatorStyle"
        ></span>
        <router-link
          v-for="(item, i) in items"
          :key="item.path"
          :ref="(el) => setLinkRef(el, i)"
          :to="item.path"
          class="link"
          exact-active-class="active"
        >{{ item.label }}</router-link>
      </div>
    </div>
  </nav>

  <!-- 移动端：只保留一个打开菜单的按钮 -->
  <button
    class="menu-btn"
    type="button"
    :aria-expanded="open"
    aria-label="打开菜单"
    @click="open = true"
  >
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
    >
      <line x1="4" y1="7" x2="20" y2="7" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="17" x2="20" y2="17" />
    </svg>
  </button>

  <!-- 移动端遮罩 -->
  <transition name="mask">
    <div v-if="open" class="drawer-mask" @click="open = false"></div>
  </transition>

  <!-- 移动端侧边栏（非玻璃，纯色底） -->
  <transition name="drawer">
    <aside v-if="open" class="drawer" aria-label="导航菜单">
      <div class="drawer-head">
        <router-link to="/" class="drawer-brand" @click="open = false">Tandyr</router-link>
        <button
          class="drawer-close"
          type="button"
          aria-label="关闭菜单"
          @click="open = false"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          >
            <line x1="6" y1="6" x2="18" y2="18" />
            <line x1="18" y1="6" x2="6" y2="18" />
          </svg>
        </button>
      </div>

      <div class="drawer-links">
        <router-link
          v-for="item in items"
          :key="item.path"
          :to="item.path"
          class="drawer-link"
          exact-active-class="active"
          @click="open = false"
        >{{ item.label }}</router-link>
      </div>
    </aside>
  </transition>
</template>

<script setup>
import { ref, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'

const items = [
  { path: '/', label: '首页' },
  { path: '/projects', label: '项目展示' },
  { path: '/blog', label: '博客' },
  { path: '/about', label: '关于我' },
]

// 移动端侧边栏开关
const open = ref(false)

// 打开侧边栏时锁定页面滚动
watch(open, (val) => {
  document.body.style.overflow = val ? 'hidden' : ''
})

function onKeydown(e) {
  if (e.key === 'Escape') open.value = false
}

// ===== 导航激活高光的滑动动画 =====
const route = useRoute()
const linksRef = ref(null)
const indicatorReady = ref(false)
const indicatorStyle = ref({})
const linkEls = []
let resizeObserver = null

function setLinkRef(el, i) {
  // router-link 组件实例取 $el，普通元素直接用
  linkEls[i] = el ? el.$el || el : null
}

function updateIndicator() {
  const container = linksRef.value
  if (!container) return

  const idx = items.findIndex((item) => item.path === route.path)
  const el = linkEls[idx]

  // 未匹配到路由，或导航处于折叠隐藏状态
  if (!el || !container.offsetWidth) {
    indicatorStyle.value = { opacity: 0 }
    return
  }

  indicatorStyle.value = {
    opacity: 1,
    width: `${el.offsetWidth}px`,
    height: `${el.offsetHeight}px`,
    transform: `translate(${el.offsetLeft}px, ${el.offsetTop}px)`,
  }
}

watch(
  () => route.path,
  async () => {
    open.value = false
    await nextTick()
    updateIndicator()
  },
  { immediate: true }
)

onMounted(async () => {
  await nextTick()
  updateIndicator()
  // 下一帧再开启过渡，避免首次定位时从原点滑入
  requestAnimationFrame(() => {
    indicatorReady.value = true
  })

  // 导航项尺寸变化（窗口缩放、字体加载等）时重新对齐，期间不做动画
  resizeObserver = new ResizeObserver(() => {
    indicatorReady.value = false
    updateIndicator()
    requestAnimationFrame(() => {
      indicatorReady.value = true
    })
  })
  if (linksRef.value) resizeObserver.observe(linksRef.value)

  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<style scoped lang="less">
@import '../assets/css/glass.less';

.navbar {
  position: fixed;
  top: 24px;
  left: 0;
  right: 0;
  z-index: 100;
  padding: 0 150px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* 灵动岛胶囊：拉满可用宽度，内容靠左 */
.island {
  .glass(999px);
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 4px;
  padding: 8px;
  border-color: var(--border-medium);

  .brand {
    padding: 11px 22px 11px 24px;
    font-size: 15px;
    font-weight: 700;
    letter-spacing: 1px;
    color: var(--text-strong);
    text-decoration: none;
    border-radius: 999px;
    white-space: nowrap;
  }

  .links {
    position: relative;
    display: flex;
    align-items: center;
    gap: 4px;
  }

  /* 激活高光：绝对定位，通过 transform / width 过渡实现滑动 */
  .link-indicator {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 0;
    pointer-events: none;
    border-radius: 999px;
    background: var(--accent-active-bg);
    box-shadow: 0 0 12px var(--accent-active-glow);
    opacity: 0;

    &.ready {
      transition:
        transform 0.32s cubic-bezier(0.4, 0, 0.2, 1),
        width 0.32s cubic-bezier(0.4, 0, 0.2, 1),
        opacity 0.2s ease;
    }
  }

  .link {
    position: relative;
    z-index: 1;
    padding: 11px 18px;
    font-size: 14px;
    letter-spacing: 1px;
    color: var(--text-2);
    text-decoration: none;
    border-radius: 999px;
    white-space: nowrap;
    transition: color 0.2s ease;

    &.active {
      color: var(--text-strong);
    }
  }
}

/* ===== 移动端菜单按钮（默认隐藏，≤1024px 显示） ===== */
.menu-btn {
  .glass(14px);
  display: none;
  position: fixed;
  top: 24px;
  left: 16px;
  z-index: 100;
  width: 48px;
  height: 48px;
  align-items: center;
  justify-content: center;
  padding: 0;
  border-color: var(--border-medium);
  color: var(--text-strong);
  font-family: inherit;
  cursor: pointer;

  svg {
    display: block;
    width: 24px;
    height: 24px;
  }
}

/* ===== 移动端侧边栏（纯色底，非玻璃） ===== */
.drawer-mask {
  position: fixed;
  inset: 0;
  z-index: 105;
  background: var(--bg-mask);
}

.drawer {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  z-index: 110;
  width: min(78vw, 300px);
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 20px 16px;
  background: var(--bg-drawer);
  border-right: 1px solid var(--border-soft);
  color: var(--text-strong);
  overflow-y: auto;

  .drawer-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 4px 4px 0 8px;
  }

  .drawer-brand {
    font-size: 18px;
    font-weight: 700;
    letter-spacing: 1px;
    color: var(--text-strong);
    text-decoration: none;
  }

  .drawer-close {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    padding: 0;
    border: none;
    background: transparent;
    color: var(--text-2);
    border-radius: 10px;
    cursor: pointer;

    svg {
      display: block;
      width: 22px;
      height: 22px;
    }
  }

  .drawer-links {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .drawer-link {
    display: block;
    padding: 14px 16px;
    font-size: 16px;
    letter-spacing: 1px;
    color: var(--text-2);
    text-decoration: none;
    border-radius: 12px;
    transition: color 0.2s ease, background 0.2s ease;

    &.active {
      color: var(--text-strong);
      background: var(--accent-active-bg);
    }
  }
}

/* 遮罩淡入淡出 */
.mask-enter-active,
.mask-leave-active {
  transition: opacity 0.25s ease;
}
.mask-enter-from,
.mask-leave-to {
  opacity: 0;
}

/* 侧边栏从左侧滑入滑出 */
.drawer-enter-active,
.drawer-leave-active {
  transition: transform 0.28s ease;
}
.drawer-enter-from,
.drawer-leave-to {
  transform: translateX(-100%);
}

/* 桌面端不显示移动端组件 */
@media (min-width: 1025px) {
  .menu-btn,
  .drawer-mask,
  .drawer {
    display: none;
  }
}

/* 移动端：隐藏桌面胶囊，只显示菜单按钮 */
@media (max-width: 1024px) {
  .navbar {
    display: none;
  }

  .menu-btn {
    display: flex;
  }
}
</style>
