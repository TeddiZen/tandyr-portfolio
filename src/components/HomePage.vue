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
        <div class="calendar">
          <div class="cal-title">{{ calendar.y }} 年 {{ calendar.m + 1 }} 月</div>
          <div class="cal-weekdays">
            <span v-for="w in WEEKDAYS" :key="w" class="cal-wd">{{ w }}</span>
          </div>
          <div class="cal-grid">
            <span
              v-for="(d, i) in calendar.cells"
              :key="i"
              class="cal-cell"
              :class="{ today: d === calendar.today }"
            >{{ d }}</span>
          </div>
        </div>

        <!-- 跳转（小玻璃卡片） -->
        <div class="links">
          <a class="link" href="#/projects">
            <span class="link-icon">📦</span>
            <span class="link-label">项目展示</span>
          </a>
          <a class="link" href="#/blog">
            <span class="link-icon">✍️</span>
            <span class="link-label">博客</span>
          </a>
          <a class="link" href="#/about">
            <span class="link-icon">👤</span>
            <span class="link-label">关于我</span>
          </a>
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

// ===== 日历 =====
const WEEKDAYS = ['一', '二', '三', '四', '五', '六', '日']
const calendar = (() => {
  const now = new Date()
  const y = now.getFullYear()
  const m = now.getMonth()
  const today = now.getDate()
  const lead = (new Date(y, m, 1).getDay() + 6) % 7 // 周一起始的前导空格
  const days = new Date(y, m + 1, 0).getDate()
  const cells = []
  for (let i = 0; i < lead; i++) cells.push(null)
  for (let d = 1; d <= days; d++) cells.push(d)
  return { y, m, today, cells }
})()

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
  padding: 24px;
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
  width: 260px;
  height: 260px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.92);
  border-color: rgba(255, 255, 255, 0.25);
  /* 叠加一圈紫色外发光，呼应星空背景，让头像成为视线焦点 */
  box-shadow:
    inset 2px -2px 1px -1px rgba(255, 255, 255, 0.35),
    inset -2px 2px 1px -1px rgba(255, 255, 255, 0.7),
    inset 6px -6px 1px -6px rgba(255, 255, 255, 0.25),
    inset -6px 6px 1px -6px rgba(255, 255, 255, 0.25),
    inset 0 0 1px rgba(255, 255, 255, 0.45),
    0 0 48px rgba(170, 150, 255, 0.35),
    0 0 120px rgba(130, 110, 255, 0.2);
  transition: transform 0.3s ease;

  svg {
    width: 120px;
    height: 120px;
  }

  &:hover {
    transform: scale(1.03);
  }
}

.nickname {
  font-size: 34px;
  font-weight: 700;
  letter-spacing: 2px;
  color: #fff;
}

.signature {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.6);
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
  color: rgba(255, 255, 255, 0.9);
  border-color: rgba(255, 255, 255, 0.12);
  text-decoration: none;
  transition: transform 0.2s ease, background 0.2s ease, color 0.2s ease;

  svg {
    width: 22px;
    height: 22px;
  }

  &:hover {
    background: rgba(255, 255, 255, 0.14);
    color: #fff;
    transform: translateY(-2px);
  }
}

.chip-text {
  font-size: 18px;
  font-weight: 600;
}

/* ===== 右：时钟（玻璃卡片） ===== */
.clock {
  .glass(20px);
  width: 100%;
  padding: 28px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  border-color: rgba(255, 255, 255, 0.12);

  .time {
    font-size: 44px;
    font-weight: 700;
    letter-spacing: 2px;
    font-variant-numeric: tabular-nums;
    color: #fff;
  }

  .date {
    font-size: 14px;
    color: rgba(255, 255, 255, 0.65);
    letter-spacing: 1px;
  }
}

/* ===== 日历（玻璃卡片，信息展示） ===== */
.calendar {
  .glass(20px);
  width: 100%;
  padding: 22px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  border-color: rgba(255, 255, 255, 0.12);

  .cal-title {
    font-size: 17px;
    font-weight: 600;
    letter-spacing: 2px;
    color: #fff;
    text-align: center;
  }

  .cal-weekdays {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 4px;

    .cal-wd {
      font-size: 12px;
      color: rgba(255, 255, 255, 0.5);
      text-align: center;
    }
  }

  .cal-grid {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 4px;

    .cal-cell {
      height: 34px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      color: rgba(255, 255, 255, 0.85);
      border-radius: 8px;
      font-variant-numeric: tabular-nums;

      &.today {
        background: rgba(170, 150, 255, 0.35);
        color: #fff;
        font-weight: 700;
        box-shadow: 0 0 12px rgba(170, 150, 255, 0.4);
      }
    }
  }
}

/* ===== 跳转（小玻璃卡片） ===== */
.links {
  display: flex;
  gap: 12px;
  width: 100%;
}

.link {
  .glass(14px);
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 14px 8px;
  color: #fff;
  border-color: rgba(255, 255, 255, 0.12);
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
    color: rgba(255, 255, 255, 0.9);
  }

  &:hover {
    background: rgba(255, 255, 255, 0.12);
    transform: translateY(-2px);
  }
}

/* ===== 随机一言（玻璃卡片） ===== */
.quote {
  .glass(16px);
  width: 100%;
  padding: 22px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: #fff;
  border-color: rgba(255, 255, 255, 0.12);
  font-family: inherit;
  cursor: pointer;
  transition: background 0.2s ease;

  .quote-text {
    font-size: 16px;
    line-height: 1.6;
  }

  .quote-hint {
    font-size: 12px;
    color: rgba(255, 255, 255, 0.5);
    letter-spacing: 1px;
  }

  &:hover {
    background: rgba(255, 255, 255, 0.12);
  }
}

/* ===== 响应式：手机端上下堆叠（上：个人信息，下：网站信息） ===== */
@media (max-width: 980px) {
  .hero {
    flex-direction: column;
    align-items: center;
    gap: 48px;
    width: 100%;
  }

  .col {
    width: min(92vw, 420px);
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
