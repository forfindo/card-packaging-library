<template>
  <div class="demo-card-container">
    <h1>my-example</h1>
    <button onclick="$CRT.Router.push('hello')">跳转hello</button>
    <div class="card-header">
      <h2>{{ title }}</h2>
      <p class="subtitle">{{ subtitle }}</p>
    </div>

    <div class="card-list">
      <div
          class="demo-card"
          v-for="(item, index) in cardList"
          :key="index">
        <div class="card-img">
          <img :src="item.image" :alt="item.title"/>
        </div>

        <div class="card-content">
          <h3 class="card-title">{{ item.title }}</h3>
          <p class="card-desc">{{ item.description }}</p>

          <div class="card-tags">
            <span
                class="tag"
                v-for="(tag, tagIndex) in item.tags"
                :key="tagIndex">
              {{ tag }}
            </span>
          </div>
          <button class="card-btn">查看详情</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: '精选内容展示'
  },
  subtitle: {
    type: String,
    default: '这里是静态展示组件的副标题'
  },
  cardList: {
    type: Array,
    default: () => [
      {
        image: 'https://picsum.photos/600/400?random=1',
        title: 'Vue3 入门教程',
        description: '详细讲解 Vue3 的核心特性和组合式 API，适合零基础入门学习。',
        tags: ['Vue3', '前端', '入门']
      },
      {
        image: 'https://picsum.photos/600/400?random=2',
        title: '响应式布局实践',
        description: '基于 Flex 和 Grid 实现的响应式布局方案，适配各种屏幕尺寸。',
        tags: ['CSS', '响应式', '布局']
      },
      {
        image: 'https://picsum.photos/600/400?random=3',
        title: '组件化开发思想',
        description: '前端组件化开发的核心思路，提高代码复用性和可维护性。',
        tags: ['组件化', '工程化', '最佳实践']
      }
    ]
  }
})
</script>

<style lang="css" scoped>
.demo-card-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  font-family: 'Arial', sans-serif;
}

.card-header {
  text-align: center;
  margin: 0 auto 40px;
}

.card-header h2 {
  color: #2c3e50;
  font-size: 28px;
  margin-bottom: 10px;
}

.subtitle {
  color: #7f8c8d;
  font-size: 16px;
}

.card-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  margin: 0 auto;
}

.demo-card {
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: transform 0.3s ease;
}

.demo-card:hover {
  transform: translateY(-5px);
}

.card-img img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.card-content {
  padding: 20px;
}

.card-title {
  color: #2c3e50;
  font-size: 20px;
  margin-bottom: 10px;
}

.card-desc {
  color: #34495e;
  font-size: 14px;
  line-height: 1.6;
  margin-bottom: 15px;
}

.card-tags {
  margin-bottom: 20px;
}

.tag {
  display: inline-block;
  padding: 4px 8px;
  background: #f1f2f6;
  color: #7f8c8d;
  font-size: 12px;
  border-radius: 4px;
  margin-right: 8px;
  margin-bottom: 8px;
}

.card-btn {
  width: 100%;
  padding: 10px;
  background: #3498db;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.3s ease;
}

.card-btn:hover {
  background: #2980b9;
}
</style>