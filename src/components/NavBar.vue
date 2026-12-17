<template>
  <nav class="navbar">
    <!-- 灵动岛胶囊主体：两端圆、中间长 -->
    <div class="island">
      <router-link to="/" class="brand" @click="open = false">Tandyr</router-link>

      <!-- 桌面端横向导航 -->
      <div class="links">
        <router-link
          v-for="item in items"
          :key="item.path"
          :to="item.path"
          class="link"
          exact-active-class="active"
        >{{ item.label }}</router-link>
      </div>

      <!-- 移动端折叠按钮 -->
      <button
        class="toggle"
        type="button"
        :aria-expanded="open"
        aria-label="展开导航"
        @click="open = !open"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
        >
          <g v-if="!open">
            <line x1="4" y1="7" x2="20" y2="7" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="17" x2="20" y2="17" />
          </g>
          <g v-else>
            <line x1="6" y1="6" x2="18" y2="18" />
            <line x1="18" y1="6" x2="6" y2="18" />
          </g>
        </svg>
      </button>
    </div>

    <!-- 移动端展开菜单（玻璃浮层） -->
    <transition name="drop">
      <div v-if="open" class="dropdown">
        <router-link
          v-for="item in items"
          :key="item.path"
          :to="item.path"
          class="drop-item"
          exact-active-class="active"
          @click="open = false"
        >{{ item.label }}</router-link>
      </div>
    </transition>
  </nav>
</template>

<script setup>
import { ref } from 'vue'

const items = [
  { path: '/', label: '首页' },
  { path: '/projects', label: '项目展示' },
  { path: '/blog', label: '博客' },
  { path: '/about', label: '关于我' },
]

const open = ref(false)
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
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .link {
    padding: 11px 18px;
    font-size: 14px;
    letter-spacing: 1px;
    color: var(--text-2);
    text-decoration: none;
    border-radius: 999px;
    white-space: nowrap;
    transition: color 0.2s ease, background 0.2s ease;

    &.active {
      color: var(--text-strong);
      background: var(--accent-active-bg);
      box-shadow: 0 0 12px var(--accent-active-glow);
    }
  }

  .toggle {
    display: none;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    border: none;
    background: transparent;
    color: var(--text-strong);
    cursor: pointer;
    border-radius: 999px;
    padding: 0;

    svg {
      width: 24px;
      height: 24px;
    }
  }
}

/* 展开菜单（玻璃浮层） */
.dropdown {
  .glass(24px);
  margin-top: 10px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 220px;
  border-color: var(--border-medium);

  .drop-item {
    padding: 12px 18px;
    font-size: 15px;
    letter-spacing: 1px;
    color: var(--text-2);
    text-decoration: none;
    border-radius: 14px;
    text-align: center;
    transition: color 0.2s ease, background 0.2s ease;

    &.active {
      color: var(--text-strong);
      background: var(--accent-active-bg);
    }
  }
}

/* 展开动画 */
.drop-enter-active,
.drop-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.drop-enter-from,
.drop-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

/* 移动端：折叠为自适应小胶囊 */
@media (max-width: 1024px) {
  .navbar {
    padding: 0 16px;
  }

  .island {
    width: auto;
    justify-content: flex-start;
  }

  .island .links {
    display: none;
  }
  .island .toggle {
    display: flex;
  }
}
</style>
