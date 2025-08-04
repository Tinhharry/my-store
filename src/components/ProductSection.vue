<template>
  <div class="product-section">
    <h2 class="section-title">{{ title }}</h2>
    <div class="product-grid">
      <ProductCard
        v-for="product in filteredProducts"
        :key="product.id"
        :product="product"
      />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useProductStore } from '@/store/ProductStore'
import ProductCard from './ProductCard.vue' // Thêm dòng này

const props = defineProps({
  category: String,
  title: String
})

const store = useProductStore()
store.fetchProducts()

const filteredProducts = computed(() =>
  store.products.filter(product => product.category === props.category)
)
</script>

<style scoped>
.product-section {
  padding: 20px;
}
.section-title {
  font-size: 24px;
  margin-bottom: 16px;
}
.product-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}
</style>
