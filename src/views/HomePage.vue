<template>
  <div class="background">
    <div class="hero">
      <!-- ===== 左：个人信息（头像为主视觉） ===== -->
      <section class="col">
        <!-- 超大圆形玻璃头像：替换成你的头像 <img src="..." alt="头像" /> -->
        <div class="avatar">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </div>

        <h1 class="nickname">Tandyr</h1>
        <p class="signature">热爱创造 · 前端开发 · 终身学习</p>

        <!-- 社交账号（玻璃按钮）：替换成你自己的链接 -->
        <div class="socials">
          <a
            class="chip"
            href="https://github.com/TeddiZen"
            target="_blank"
            rel="noopener"
            title="GitHub"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path
                d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"
              />
            </svg>
          </a>

          <a class="chip" href="mailto:your@email.com" title="邮箱">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
          </a>

          <a class="chip chip-text" href="#" title="微博">微</a>
          <a class="chip chip-text" href="#" title="知乎">知</a>
          <a class="chip chip-text" href="#" title="Bilibili">B</a>
        </div>
      </section>

      <!-- ===== 右：网站信息 + 小功能 ===== -->
      <section class="col">
        <!-- 时间区域（玻璃卡片） -->
        <div class="clock">
          <div class="time">{{ time }}</div>
          <div class="date">{{ date }}</div>
        </div>

        <!-- 日历（玻璃卡片，信息展示） -->
        <CalendarCard />

        <!-- 跳转（小玻璃卡片） -->
        <div class="links">
          <router-link class="link" to="/projects">
            <span class="link-icon">📦</span>
            <span class="link-label">项目展示</span>
          </router-link>
          <router-link class="link" to="/blog">
            <span class="link-icon">✍️</span>
            <span class="link-label">博客</span>
          </router-link>
          <router-link class="link" to="/about">
            <span class="link-icon">👤</span>
            <span class="link-label">关于我</span>
          </router-link>
        </div>

        <!-- 随机一言（玻璃卡片） -->
        <button class="quote" type="button" @click="nextQuote" title="点击换一句">
          <span class="quote-text">“{{ quote }}”</span>
          <span class="quote-hint">随机一言 · 点击换一句</span>
        </button>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import CalendarCard from '../components/CalendarCard.vue'

// ===== 实时时钟 =====
const time = ref('')
const date = ref('')
const WEEK = ['日', '一', '二', '三', '四', '五', '六']
let timer = 0

function pad(n) {
  return n < 10 ? '0' + n : '' + n
}

function tick() {
  const now = new Date()
  time.value = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`
  date.value = `${now.getFullYear()} 年 ${now.getMonth() + 1} 月 ${now.getDate()} 日 · 星期${WEEK[now.getDay()]}`
}

onMounted(() => {
  tick()
  timer = setInterval(tick, 1000)
})

onBeforeUnmount(() => {
  clearInterval(timer)
})

// ===== 随机一言 =====
const quotes = [
  'Stay hungry, stay foolish.',
  '日拱一卒，功不唐捐。',
  '把简单的事做到极致。',
  '热爱可抵岁月漫长。',
  '代码改变世界。',
]
const quote = ref(quotes[0])

function nextQuote() {
  let i
  do {
    i = Math.floor(Math.random() * quotes.length)
  } while (quotes[i] === quote.value && quotes.length > 1)
  quote.value = quotes[i]
}
</script>

<style scoped lang="less">
@import '../assets/css/glass.less';

.background {
  position: relative;
  min-height: 100vh;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 88px 24px 24px; /* 顶部让出导航栏 */
}

.hero {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 80px;
}

/* 纯布局容器：只负责左右/上下排列 */
.col {
  width: 420px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 22px;
  text-align: center;
}

/* ===== 左：超大圆形玻璃头像（主视觉） ===== */
.avatar {
  .glass(50%);
  animation: card-in 0.45s ease-out both;
  width: 260px;
  height: 260px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-1);
  border-color: var(--border-bright);
  /* 叠加一圈紫色外发光，呼应星空背景，让头像成为视线焦点 */
  box-shadow:
    inset 2px -2px 1px -1px var(--glass-highlight-soft),
    inset -2px 2px 1px -1px var(--glass-highlight-strong),
    inset 6px -6px 1px -6px var(--glass-highlight-faint),
    inset -6px 6px 1px -6px var(--glass-highlight-faint),
    inset 0 0 1px var(--glass-highlight-mid),
    0 0 48px var(--accent-avatar-glow),
    0 0 120px var(--accent-avatar-glow-outer);
  transition: transform 0.3s ease;

  svg {
    width: 120px;
    height: 120px;
  }
}

.nickname {
  font-size: 34px;
  font-weight: 700;
  letter-spacing: 2px;
  color: var(--text-strong);
}

.signature {
  font-size: 14px;
  color: var(--text-3);
  letter-spacing: 1px;
}

.socials {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
}

/* 社交按钮（玻璃卡片） */
.chip {
  .glass(14px);
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-1);
  border-color: var(--border-soft);
  text-decoration: none;
  transition: transform 0.2s ease, background 0.2s ease, color 0.2s ease;

  svg {
    width: 22px;
    height: 22px;
  }
}

.chip-text {
  font-size: 18px;
  font-weight: 600;
}

/* ===== 右：时钟（玻璃卡片） ===== */
.clock {
  .glass(20px);
  animation: card-in 0.45s ease-out 80ms both;
  width: 100%;
  padding: 28px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  border-color: var(--border-soft);

  .time {
    font-size: 44px;
    font-weight: 700;
    letter-spacing: 2px;
    font-variant-numeric: tabular-nums;
    color: var(--text-strong);
  }

  .date {
    font-size: 14px;
    color: var(--text-3);
    letter-spacing: 1px;
  }
}

/* ===== 日历（玻璃卡片，信息展示） ===== */
/* ===== 跳转（小玻璃卡片） ===== */
.links {
  display: flex;
  gap: 12px;
  width: 100%;

  .link:nth-child(1) {
    animation-delay: 140ms;
  }
  .link:nth-child(2) {
    animation-delay: 200ms;
  }
  .link:nth-child(3) {
    animation-delay: 260ms;
  }
}

.link {
  .glass(14px);
  animation: card-in 0.4s ease-out both;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 14px 8px;
  color: var(--text-strong);
  border-color: var(--border-soft);
  font-family: inherit;
  text-decoration: none;
  transition: transform 0.2s ease, background 0.2s ease;

  .link-icon {
    font-size: 20px;
    line-height: 1;
  }

  .link-label {
    font-size: 13px;
    letter-spacing: 1px;
    color: var(--text-1);
  }
}

/* ===== 随机一言（玻璃卡片） ===== */
.quote {
  .glass(16px);
  animation: card-in 0.45s ease-out 320ms both;
  width: 100%;
  padding: 22px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: var(--text-strong);
  border-color: var(--border-soft);
  font-family: inherit;
  cursor: pointer;
  transition: background 0.2s ease;

  .quote-text {
    font-size: 16px;
    line-height: 1.6;
  }

  .quote-hint {
    font-size: 12px;
    color: var(--text-4);
    letter-spacing: 1px;
  }
}

/* ===== 响应式：手机端上下堆叠（上：个人信息，下：网站信息） ===== */
@media (max-width: 980px) {
  .background {
    align-items: flex-start; /* 手机端堆叠变高，顶部对齐，避免溢出被导航栏遮挡 */
  }

  .hero {
    flex-direction: column;
    align-items: center;
    gap: 48px;
    width: 100%;
  }

  .col {
    width: min(92vw, 420px);
  }

  /* 首屏：个人信息列占满一屏并垂直居中，让头像处于显眼的偏中位置 */
  .hero .col:first-child {
    min-height: calc(100vh - 112px);
    justify-content: center;
  }

  .avatar {
    width: 200px;
    height: 200px;

    svg {
      width: 92px;
      height: 92px;
    }
  }
}
</style>
