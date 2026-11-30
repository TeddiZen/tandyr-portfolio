<template>
  <div class="container">
    <div class="projects">
      <div class="window">项目1</div>
      <div class="window">项目2</div>
    </div>

    <div class="blog">
      <div class="window">博客A</div>
      <div class="window">博客B</div>
    </div>
  </div>
</template>

<style scoped>
/* 浮动动画 */
@keyframes float {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-16px); }
  100% { transform: translateY(0px); }
}

/* grid 外层容器 */
.container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
}

/* ---------- 各窗口浮动节奏 ---------- */
.projects { --dur: 12s; --delay: -2s; }
.blog { --dur: 10s; --delay: -4.5s; }

.window {
  width: 140px;
  height: 90px;
  background: #181825;
  border: 1px solid #585b70;
  border-radius: 12px;
  color: #cad3f5;
  display: grid;
  place-items: center;

  animation: float var(--dur) ease-in-out infinite;
  animation-delay: var(--delay);
}
</style>