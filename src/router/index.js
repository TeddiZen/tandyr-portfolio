import { createRouter, createWebHashHistory } from 'vue-router'
import HomePage from '../views/HomePage.vue'
import Projects from '../views/Projects.vue'
import Blog from '../views/Blog.vue'
import About from '../views/About.vue'

// 使用 hash 模式，静态部署无需服务器额外配置
const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: HomePage },
    { path: '/projects', component: Projects },
    { path: '/blog', component: Blog },
    { path: '/about', component: About },
  ],
})

export default router
