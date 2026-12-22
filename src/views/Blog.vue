<template>
  <div class="blog">
    <!-- ===== 页头：约占半屏 ===== -->
    <header class="hero">
      <div class="hero-panel">
        <h1>我的博客</h1>
        <p>
          这里记录我在前端开发、界面设计与日常学习中的思考与实践。<br />
          愿每一篇文章，都是一次与你的交流。
        </p>
      </div>
    </header>

    <!-- ===== 主体：左栏 / 文章列表 / 右栏 ===== -->
    <div class="layout">
      <!-- 左侧边栏 -->
      <aside class="sidebar left">
        <!-- 个人信息 -->
        <section class="card profile-card">
          <!-- 圆形液态玻璃头像：替换成你的头像 <img src="..." alt="头像" /> -->
          <div class="avatar">
            <img class="avatar-img" src="../assets/avatar.webp" alt="头像">
          </div>
          <h2 class="site-name">Tandyr</h2>
          <p class="bio">热爱创造 · 前端开发 · 终身学习</p>

          <div class="socials">
            <a
              class="social"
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
            <a class="social" href="mailto:your@email.com" title="邮箱">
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
            <a class="social" href="#" title="微博">微</a>
            <a class="social" href="#" title="知乎">知</a>
            <a class="social" href="#" title="Bilibili">B</a>
          </div>
        </section>

        <!-- 公告 -->
        <section class="card side-card">
          <h3 class="card-title">公告</h3>
          <p class="notice-text">
            博客仍在持续建设中，文章会不定期更新。欢迎通过 GitHub 或邮件与我交流。
          </p>
          <router-link class="announce-btn" to="/about">了解更多</router-link>
        </section>

        <!-- 分类 -->
        <section class="card side-card">
          <h3 class="card-title">分类</h3>
          <ul class="cat-list">
            <li v-for="c in categories" :key="c.id">
              <span class="cat-name">{{ c.name }}</span>
              <span class="cat-count">{{ c.count }}</span>
            </li>
          </ul>
        </section>

        <!-- 标签 -->
        <section class="card side-card">
          <h3 class="card-title">标签</h3>
          <div class="tag-cloud">
            <span v-for="t in tags" :key="t.id" class="tag">{{ t.name }}</span>
          </div>
        </section>
      </aside>

      <!-- 中间主区域：文章列表 -->
      <main ref="mainRef" class="main">
        <!-- 搜索框 -->
        <div class="search">
          <input
            v-model="keyword"
            class="search-input"
            type="search"
            placeholder="搜索文章…"
            aria-label="搜索文章"
          />
          <button class="search-btn" type="button" aria-label="搜索">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
        </div>

        <div v-if="loading" class="card state-card">加载中…</div>
        <div v-else-if="!posts.length" class="card state-card">暂无文章</div>

        <template v-else>
        <article
          v-for="(post, i) in posts"
          :key="post.id"
          class="card post-card"
          :style="{ '--i': i }"
        >
          <!-- 封面（为空显示占位图） -->
          <div class="cover">
            <img v-if="post.cover" :src="post.cover" :alt="post.title" loading="lazy" />
            <div v-else class="cover-ph">
              {{ post.category ? post.category.name : '未分类' }}
            </div>
          </div>

          <div class="post-body">
            <h2 class="post-title">
              <span class="title-text">{{ post.title }}</span>
            </h2>

            <p class="post-desc">{{ post.description || '暂无摘要' }}</p>

            <div class="post-tags">
              <span v-if="post.category" class="pill cat">{{ post.category.name }}</span>
              <span v-for="s in post.techStack" :key="'s-' + s" class="pill tech">{{ s }}</span>
              <span v-for="t in post.tags" :key="'t-' + t.id" class="pill">{{ t.name }}</span>
            </div>

            <div class="post-dates">
              <span>发布于 {{ post.publishedAt || '—' }}</span>
              <span>最后更新于 {{ post.updatedAt || '—' }}</span>
            </div>
          </div>
        </article>
        </template>

        <!-- 分页 -->
        <nav v-if="!loading" class="pagination" aria-label="分页">
          <button
            class="page-btn page-nav"
            type="button"
            :disabled="page <= 1"
            aria-label="上一页"
            @click="goPage(page - 1)"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <template v-for="(item, i) in visiblePages" :key="i">
            <span v-if="item === '...'" class="page-dots">…</span>
            <button
              v-else
              class="page-btn"
              type="button"
              :class="{ active: item === page }"
              :aria-current="item === page ? 'page' : undefined"
              @click="goPage(item)"
            >{{ item }}</button>
          </template>

          <button
            class="page-btn page-nav"
            type="button"
            :disabled="page >= pagination.totalPages"
            aria-label="下一页"
            @click="goPage(page + 1)"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </nav>
      </main>

      <!-- 右侧边栏 -->
      <aside class="sidebar right">
        <!-- 最新动态 -->
        <section class="card side-card">
          <h3 class="card-title">最新动态</h3>
          <ul class="update-list">
            <li v-for="u in latestUpdates" :key="u.id">
              <span class="dot"></span>
              <span class="u-title">{{ u.title }}</span>
              <span class="u-date">{{ u.updatedAt }}</span>
            </li>
          </ul>
        </section>

        <!-- 日历 -->
        <CalendarCard />
      </aside>
    </div>

    <!-- 返回顶部（第一张文章卡接近导航栏时渐显） -->
    <button
      class="back-top"
      :class="{ show: showBackTop }"
      type="button"
      aria-label="返回顶部"
      @click="scrollToTop"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M12 19V5" />
        <polyline points="5 12 12 5 19 12" />
      </svg>
    </button>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { fetchPosts } from '../api/blog'
import CalendarCard from '../components/CalendarCard.vue'

const PAGE_SIZE = 10

const posts = ref([])
const keyword = ref('')
const loading = ref(true)
const page = ref(1)
const pagination = ref({ page: 1, pageSize: PAGE_SIZE, total: 0, totalPages: 1 })
const mainRef = ref(null)

async function loadPosts(p = 1) {
  loading.value = true
  try {
    const res = await fetchPosts({ page: p, pageSize: PAGE_SIZE })
    if (res.code === 0) {
      posts.value = res.data.list
      pagination.value = res.data.pagination
      page.value = res.data.pagination.page
    } else {
      posts.value = []
    }
  } finally {
    loading.value = false
    nextTick(updateBackTop)
  }
}

// ===== 返回顶部 =====
const showBackTop = ref(false)

function updateBackTop() {
  const firstCard = mainRef.value?.querySelector('.post-card')
  if (!firstCard) {
    showBackTop.value = false
    return
  }
  const nav = document.querySelector('.navbar')
  const navBottom = nav ? nav.getBoundingClientRect().bottom : 92
  // 第一张文章卡顶部接近导航栏底部时显示
  showBackTop.value = firstCard.getBoundingClientRect().top <= navBottom + 60
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  window.addEventListener('scroll', updateBackTop, { passive: true })
  window.addEventListener('resize', updateBackTop)
  loadPosts(1)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateBackTop)
  window.removeEventListener('resize', updateBackTop)
})

function goPage(p) {
  const total = pagination.value.totalPages
  if (loading.value || p < 1 || p > total || p === page.value) return
  loadPosts(p).then(() => {
    mainRef.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  })
}

// 页码展示：最多 4 个，跟随当前页滑动；两侧多余页用省略号占位
const visiblePages = computed(() => {
  const total = pagination.value.totalPages
  const cur = page.value
  if (total <= 4) return Array.from({ length: total }, (_, i) => i + 1)

  let start = cur - 1
  let end = cur + 2
  if (start < 1) {
    start = 1
    end = 4
  }
  if (end > total) {
    end = total
    start = total - 3
  }

  const pages = []
  if (start > 1) pages.push('...')
  for (let i = start; i <= end; i++) pages.push(i)
  if (end < total) pages.push('...')
  return pages
})

// 分类及文章数量（含"未分类"）
// TODO: 之后分页查询时，需要在 API 中返回分类数量
const categories = computed(() => {
  const map = new Map()
  let uncategorized = 0
  for (const p of posts.value) {
    if (!p.category) {
      uncategorized++
      continue
    }
    const key = p.category.id
    if (!map.has(key)) map.set(key, { ...p.category, count: 0 })
    map.get(key).count++
  }
  const list = [...map.values()]
  if (uncategorized) list.push({ id: 'uncategorized', name: '未分类', count: uncategorized })
  return list
})

// 去重标签
const tags = computed(() => {
  const map = new Map()
  for (const p of posts.value) {
    for (const t of p.tags || []) {
      if (!map.has(t.id)) map.set(t.id, t)
    }
  }
  return [...map.values()]
})

// 最新动态：按更新时间取前 4 条
const latestUpdates = computed(() =>
  [...posts.value]
    .sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''))
    .slice(0, 4)
)
</script>

<style scoped lang="less">
@import '../assets/css/glass.less';

.blog {
  min-height: 100vh;
  max-width: 1440px;
  margin: 0 auto;
  padding: 96px 24px 48px;
}

/* ===== 页头：约占半屏 ===== */
.hero {
  min-height: 50vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 0 48px;
}

.hero-panel {
  .glass(32px);
  width: min(100%, 760px);
  padding: 56px 48px;
  text-align: center;
  border-color: var(--border-medium);
  color: var(--text-strong);
  animation: card-in 0.45s ease-out both;

  h1 {
    font-size: 44px;
    font-weight: 700;
    letter-spacing: 8px;
  }

  p {
    margin-top: 18px;
    font-size: 15px;
    line-height: 1.9;
    letter-spacing: 1px;
    color: var(--text-3);
  }
}

/* ===== 三栏布局 ===== */
.layout {
  display: grid;
  grid-template-columns: 280px minmax(0, 1fr) 280px;
  grid-template-areas: 'left main right';
  gap: 20px;
  align-items: start;
}

.sidebar {
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-width: 0;
}

.left {
  grid-area: left;
}

.main {
  grid-area: main;
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-width: 0;
  scroll-margin-top: 96px;
}

/* ===== 搜索框：整体一个胶囊玻璃，按钮是胶囊内最右侧的圆形区域 ===== */
.search {
  margin: 24px 2px;
  
  .glass(999px);
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 6px 6px 24px;
  border-color: var(--border-soft);
  animation: card-in 0.4s ease-out both;
}

.search-input {
  flex: 1;
  min-width: 0;
  height: 48px;
  background: transparent;
  border: none;
  outline: none;
  color: var(--text-strong);
  font-family: inherit;
  font-size: 16px;
  letter-spacing: 1px;

  &::placeholder {
    color: var(--text-4);
  }
}

.search-btn {
  flex: none;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: var(--accent-active-bg);
  box-shadow: 0 0 12px var(--accent-active-glow);
  color: var(--text-strong);
  font-family: inherit;
  cursor: pointer;

  svg {
    display: block;
    width: 22px;
    height: 22px;
  }
}

.right {
  grid-area: right;
}

/* ===== 通用玻璃卡片 ===== */
.card {
  .glass(20px);
  padding: 20px;
  border-color: var(--border-soft);
  color: var(--text-strong);
  min-width: 0;
  animation: card-in 0.4s ease-out both;
}

.card-title {
  margin-bottom: 14px;
  padding-left: 10px;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 2px;
  color: var(--text-strong);
  border-left: 3px solid var(--accent-line);
}

/* ===== 左栏：个人信息 ===== */
.profile-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;

  .avatar {
    .glass(50%);
    width: 96px;
    height: 96px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--text-1);
    border-color: var(--border-bright);

    .avatar-img {
      width: 98%;
      border-radius: 50%;
    }
  }

  .site-name {
    margin-top: 16px;
    font-size: 20px;
    font-weight: 700;
    letter-spacing: 1px;
  }

  .bio {
    margin-top: 8px;
    font-size: 13px;
    line-height: 1.7;
    color: var(--text-3);
  }

  .socials {
    margin-top: 18px;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
  }
}

.social {
  .glass-chip(12px);
  width: 38px;
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-1);
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;

  svg {
    width: 18px;
    height: 18px;
  }
}

/* ===== 左栏：公告 / 分类 / 标签 ===== */
.notice-text {
  font-size: 13px;
  line-height: 1.8;
  color: var(--text-3);
}

.announce-btn {
  .glass-chip(12px);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-top: 16px;
  padding: 10px 22px;
  font-size: 13px;
  letter-spacing: 2px;
  color: var(--text-strong);
  text-decoration: none;
}

.cat-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;

  li {
    .glass-chip(10px);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 9px 12px;
    font-size: 13px;

    .cat-name {
      color: var(--text-1);
    }

    .cat-count {
      font-size: 12px;
      color: var(--text-4);
    }
  }
}

.tag-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;

  .tag {
    .glass-chip(999px);
    padding: 5px 12px;
    font-size: 12px;
    color: var(--text-2);
  }
}

/* ===== 中间：文章卡片 ===== */
.post-card {
  --card-h: 190px;
  --card-pad: 18px;
  display: grid;
  /* 封面固定 4:3：宽度由卡片内高反推 = (内高) × 4 / 3 */
  grid-template-columns:
    calc((var(--card-h) - var(--card-pad) * 2 - 2px) * 4 / 3)
    minmax(0, 1fr);
  gap: 18px;
  padding: var(--card-pad);
  /* 固定高度：1 行标题 + 2 行摘要 + 1 行标签 + 1 行日期，超出隐藏 */
  height: var(--card-h);
  overflow: hidden;
  cursor: pointer;
  /* 逐张错峰入场 */
  animation-delay: calc(var(--i, 0) * 60ms);
}

.cover {
  border-radius: 14px;
  overflow: hidden;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, var(--accent-cover-from), var(--accent-cover-to));

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .cover-ph {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    letter-spacing: 2px;
    color: var(--text-4);
  }
}

.post-body {
  display: flex;
  flex-direction: column;
  gap: 10px;
  height: 100%;
  min-width: 0;
  overflow: hidden;

  .post-title {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    font-size: 18px;
    font-weight: 600;
    line-height: 1.5;
    color: var(--text-strong);

    .title-text {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }

  .post-desc {
    font-size: 13px;
    line-height: 1.7;
    color: var(--text-3);
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .post-tags {
    display: flex;
    flex-wrap: wrap;
    align-content: flex-start;
    gap: 8px;
    /* 最多显示一行标签，超出隐藏 */
    max-height: 26px;
    overflow: hidden;

    .pill {
      .glass-chip(999px);
      padding: 4px 10px;
      font-size: 12px;
      color: var(--text-2);

      &.cat {
        color: var(--text-accent);
        background: var(--accent-tag-bg);
      }

      &.tech {
        color: var(--text-tech);
        background: var(--tech-bg);
      }
    }
  }

  .post-dates {
    margin-top: auto;
    display: flex;
    flex-wrap: nowrap;
    gap: 16px;
    font-size: 12px;
    color: var(--text-4);
    letter-spacing: 0.5px;
    overflow: hidden;

    span {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }
}

/* ===== 分页 ===== */
.pagination {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 8px 0 4px;
}

.page-btn {
  .glass-chip(10px);
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  font-family: inherit;
  font-size: 14px;
  line-height: 1;
  color: var(--text-2);
  font-variant-numeric: tabular-nums;
  cursor: pointer;

  &.active {
    color: var(--text-strong);
    font-weight: 700;
    background: var(--accent-active-bg);
    box-shadow: 0 0 12px var(--accent-glow);
  }

  /* 上一页 / 下一页：更醒目，并与页码卡片拉开距离 */
  &.page-nav {
    width: 44px;
    height: 44px;
    color: var(--text-strong);
    background: var(--accent-soft-bg);
    border-color: var(--border-strong);
    box-shadow:
      inset 1px -1px 1px -1px var(--glass-highlight-mid),
      inset -1px 1px 1px -1px var(--glass-highlight-bright),
      0 0 14px var(--accent-active-glow);

    svg {
      display: block;
      width: 20px;
      height: 20px;
    }

    &:first-child {
      margin-right: 12px;
    }

    &:last-child {
      margin-left: 12px;
    }
  }

  &:disabled {
    opacity: 0.35;
    cursor: default;
  }
}

.page-dots {
  width: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: var(--text-4);
}

/* 加载 / 空状态 */
.state-card {
  padding: 40px 20px;
  text-align: center;
  font-size: 14px;
  letter-spacing: 1px;
  color: var(--text-3);
}

/* ===== 右栏：最新动态 ===== */
.update-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 12px;

  li {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    font-size: 13px;
  }

  .dot {
    flex: none;
    width: 6px;
    height: 6px;
    margin-top: 7px;
    border-radius: 50%;
    background: var(--accent-dot);
    box-shadow: 0 0 8px var(--accent-dot-glow);
  }

  .u-title {
    flex: 1;
    min-width: 0;
    line-height: 1.5;
    color: var(--text-2);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .u-date {
    flex: none;
    font-size: 12px;
    color: var(--text-4);
  }
}

/* ===== 返回顶部 ===== */
.back-top {
  .glass(16px);
  position: fixed;
  right: 64px;
  bottom: 128px;
  z-index: 90;
  width: 52px;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border-color: var(--border-soft);
  color: var(--text-strong);
  font-family: inherit;
  cursor: pointer;
  opacity: 0;
  transform: translateY(12px);
  pointer-events: none;
  transition: opacity 0.3s ease, transform 0.3s ease;

  svg {
    display: block;
    width: 22px;
    height: 22px;
  }

  &.show {
    opacity: 1;
    transform: translateY(0);
    pointer-events: auto;
  }
}

/* ===== 响应式：grid 结构随宽度收缩，手机端只留主区域 ===== */
@media (max-width: 1200px) {
  .layout {
    grid-template-columns: 280px minmax(0, 1fr);
    grid-template-areas: 'left main';
  }

  .right {
    display: none;
  }

  /* 两栏时适当缩小卡片高度，给 4:3 封面留出正文宽度 */
  // .post-card {
  //   --card-h: 170px;
  // }
}

@media (max-width: 860px) {
  .blog {
    padding: 88px 16px 40px;
  }

  .hero-panel {
    padding: 40px 24px;

    h1 {
      font-size: 32px;
      letter-spacing: 4px;
    }

    p {
      font-size: 14px;
    }
  }

  .layout {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas: 'main';
  }

  .left,
  .right {
    display: none;
  }

  .post-card {
    grid-template-columns: minmax(0, 1fr);
    /* 手机端封面改为整宽堆叠，固定高度不足以容纳，改为自适应 */
    height: auto;
  }

  .cover {
    height: auto;
    aspect-ratio: 4 / 3;
  }

  .back-top {
    right: 32px;
    bottom: 64px;
    width: 46px;
    height: 46px;

    svg {
      width: 20px;
      height: 20px;
    }
  }
}
</style>
