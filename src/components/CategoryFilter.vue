<script setup>
defineProps({
  categories: Array, // 所有分类列表
  activeCategory: String, // 当前选中的分类
})

// 声明要发送的事件
const emit = defineEmits(['update-category'])

function selectCategory(cat) {
  // 触发事件，将选中的分类传给父组件
  emit('update-category', cat)
}
</script>

<template>
  <div class="filter-bar">
    <button
      v-for="cat in categories"
      :key="cat"
      :class="{ active: activeCategory === cat }"
      @click="selectCategory(cat)"
    >
      {{ cat }}
    </button>
  </div>
</template>

<style scoped>
.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 24px;
}
.filter-bar button {
  padding: 6px 16px;
  border: 1px solid #ddd;
  border-radius: 20px;
  background: #fff;
  color: #555;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}
.filter-bar button:hover {
  border-color: #42b883;
  color: #42b883;
}
.filter-bar button.active {
  background: #42b883;
  color: #fff;
  border-color: #42b883;
}
</style>
