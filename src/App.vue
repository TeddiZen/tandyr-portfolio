<template>
  <div class="index">
    <StarField />
    <HomePage />
  </div>
</template>

<script setup>
import StarField from './components/StarField.vue'
import HomePage from './components/HomePage.vue'
</script>


<style scoped lang="less">
  // 毛玻璃效果复用
  .glass-mixin() {
    /* 半透底色 */
    background: rgba(255, 255, 255, 0.08);
    /* 毛玻璃模糊 */
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px); /* Safari兼容 */
    border: 1px solid rgba(255, 255, 255, 0.15);
    border-radius: 16px;
    box-shadow: 0 16px 32px rgba(0,0,0,0.4);
    color: #fff;
    transition: all 0.3s ease;
  }
</style>