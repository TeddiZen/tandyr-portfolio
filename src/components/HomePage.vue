<template>
  <div class="background">
    <div class="glass-card glass">
      <span>首页内容</span>
    </div>
  </div>
</template>

<script setup>
// js 逻辑
</script>

<style scoped lang="less">
  @import '../assets/css/glass.css';

  // 毛玻璃效果复用
  .glass-mixin() {
    /* 半透底色 */
    background: rgba(255, 255, 255, 0.04);
    /* 毛玻璃模糊 */
    backdrop-filter: blur(4px) saturate(170%) brightness(1.1);
    -webkit-backdrop-filter: blur(4px) saturate(170%) brightness(1.1); // Safari兼容
    /* 边框 */
    border: 1px solid rgba(255, 255, 255, 0.15);
    border-radius: 16px;
    /* 阴影 */
    box-shadow: 0 16px 32px rgba(0,0,0,0.3);
    color: #fff;
    transition: all 0.3s ease;
  }

  .background {
    position: relative;
    height: 100vh;
    width: 100%;

    display: flex;
    justify-content: center;
    align-items: center;
  }

  .glass-card {
    
    display: flex;
    justify-content: center;
    align-items: center;

    /* 文字 */
    color: #fff;
    font-size: 24px;
    font-weight: bold;

    height: 100px;
    width: 250px;
    position: relative;

  }
</style>