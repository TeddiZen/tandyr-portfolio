<template>
  <div class="page">
    <div class="panel">
      <div class="icon">📦</div>
      <h1>项目展示</h1>
      <p>这里将展示我的项目作品，敬请期待。</p>
    </div>
  </div>
</template>

<style scoped lang="less">
@import '../assets/css/glass.less';

.page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 96px 24px 24px;
}

.panel {
  .glass(28px);
  animation: card-in 0.45s ease-out both;
  width: min(92vw, 420px);
  padding: 56px 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  text-align: center;
  border-color: var(--border-soft);

  .icon {
    font-size: 44px;
    line-height: 1;
  }

  h1 {
    font-size: 28px;
    letter-spacing: 3px;
    color: var(--text-strong);
  }

  p {
    font-size: 14px;
    color: var(--text-3);
    letter-spacing: 1px;
  }
}
</style>
