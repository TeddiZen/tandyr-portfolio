<template>
  <div class="page">
    <div class="panel">
      <div class="icon">✍️</div>
      <h1>博客</h1>
      <p>这里将记录我的思考与分享，敬请期待。</p>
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
  width: min(92vw, 420px);
  padding: 56px 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  text-align: center;
  border-color: rgba(255, 255, 255, 0.12);

  .icon {
    font-size: 44px;
    line-height: 1;
  }

  h1 {
    font-size: 28px;
    letter-spacing: 3px;
    color: #fff;
  }

  p {
    font-size: 14px;
    color: rgba(255, 255, 255, 0.6);
    letter-spacing: 1px;
  }
}
</style>
