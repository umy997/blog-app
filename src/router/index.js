import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

// 两种路由模式的区别：createWebHistory 产生干净的 URL（/post/1），
// 需要服务器配置支持。如果部署环境不确定，可以用 createWebHashHistory，
// URL 中带 # 号（/#/post/1），无需服务器配置。

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue'),
    },
    {
      // 动态路由：:id 是占位符，匹配任意值
      // /post/1、/post/2、/post/hello 都会匹配到这条
      path: '/post/:id',
      name: 'post',
      // 懒加载：访问时才加载，打包时会拆分出独立的 JS 文件
      component: () => import('../views/PostView.vue'),
    },
  ],
})

export default router
