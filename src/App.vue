<template>
  <div class="index">
    <!-- <StarField /> -->
    <Background />
    <NavBar />
    <router-view />
  </div>
</template>

<script setup>
import StarField from './components/StarField.vue'
import Background from './components/Background.vue'
import NavBar from './components/NavBar.vue'


// 首屏加载面板动画
import { onMounted } from 'vue'

const MIN_SHOW = 800   // 至少展示 800ms，按需调

onMounted(async () => {
  const splash = document.getElementById('splash')
  if (!splash) return

  await new Promise(r => setTimeout(r, MIN_SHOW))

  splash.classList.add('hide')
  setTimeout(() => splash.remove(), 500)
})
</script>


<style scoped lang="less">
</style>