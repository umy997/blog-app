<!-- 文件路径：src/components/NavBar.vue -->
<script setup>
import { useDarkMode } from '../composables/useDarkMode.js'
import { useFavoriteStore } from '../stores/useFavoriteStore.js'

const favoriteStore = useFavoriteStore()

const { isDark, toggleDark } = useDarkMode()
</script>

<template>
  <header class="navbar">
    <a href="/" class="logo">Blog</a>
    <nav>
      <a href="/">首页</a>
      <a href="/about">关于</a>
      <!-- 收藏数量徽标 -->
      <span class="fav-badge" v-if="favoriteStore.favoriteCount > 0">
        收藏 {{ favoriteStore.favoriteCount }}
      </span>
      <button class="theme-btn" @click="toggleDark">
        {{ isDark ? '&#x2600; 亮色' : '☾ 暗黑' }}
      </button>
    </nav>
  </header>
</template>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 960px;
  margin: 0 auto;
  padding: 20px 0 16px;
  border-bottom: 1px solid #eee;
}
.logo {
  font-size: 24px;
  font-weight: 700;
  color: #42b883;
  text-decoration: none;
}
nav {
  display: flex;
  align-items: center;
  gap: 20px;
}
nav a {
  text-decoration: none;
  color: #555;
  font-size: 15px;
  transition: color 0.2s;
}
nav a:hover {
  color: #42b883;
}
.theme-btn {
  background: none;
  border: 1px solid #ddd;
  border-radius: 6px;
  padding: 4px 10px;
  cursor: pointer;
  font-size: 13px;
  color: #555;
}
.theme-btn:hover {
  border-color: #42b883;
  color: #42b883;
}
.fav-badge {
  background: #e74c3c;
  color: #fff;
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 13px;
}
</style>
