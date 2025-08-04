<template>
  <div class="home-wrapper">
    <!-- Main content -->
    <div class="main-content">
      <!-- Sidebar -->
      <aside class="sidebar">
        <div class="sidebar-title">
          Danh mục sản phẩm
        </div>
     
        <ul class="category-list">
          <li
            v-for="cat in categories"
            :key="cat"
            :class="{ active: selectedCategory === cat }"
            @click="selectCategory(cat)"
          >
            {{ cat }}
          </li>
        </ul>

        <div class="filter-section">
          <h4>Sắp xếp</h4>
          <select v-model="sortOption">
            <option value="default">
              Mặc định
            </option>
            <option value="nameAsc">
              Tên A-Z
            </option>
            <option value="nameDesc">
              Tên Z-A
            </option>
            <option value="priceAsc">
              Giá tăng dần
            </option>
            <option value="priceDesc">
              Giá giảm dần
            </option>
          </select>

          <h4>Lọc theo mức giá</h4>
          <select v-model="priceFilter">
            <option value="">
              Tất cả
            </option>
            <option value="0-500">
              Dưới 500k
            </option>
            <option value="500-1000">
              500k - 1 triệu
            </option>
            <option value="1000-">
              Trên 1 triệu
            </option>
          </select>

          <h4>Thương hiệu</h4>
          <select v-model="brandFilter">
            <option value="">
              Tất cả
            </option>
            <option
              v-for="brand in uniqueBrands"
              :key="brand"
              :value="brand"
            >
              {{ brand }}
            </option>
          </select>
        </div>
      </aside>

      <!-- Product section -->
      <section class="product-section">
        <div class="section-title">
          {{ selectedCategory }}
        </div>
        <ProductSection
          :category="selectedCategory"
          :products="filteredAndSortedProducts"
        />
        <ProductList
          :products="filteredAndSortedProducts"
          v-if="filteredAndSortedProducts.length"
        />

      </section>
    </div>
   

    <!-- Footer -->
    <AppFooter />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useProductStore } from '@/store/ProductStore' // đúng path
import ProductSection from '@/components/ProductSection.vue'




const store = useProductStore()
onMounted(() => {
  store.fetchProducts()
})

// Store


// Categories
const categories = [
  'Thời trang nam',
  'Thời trang nữ',
  'Điện thoại & Phụ kiện',
  'Điện gia dụng',
  'Đồng hồ & Trang sức',
  'Dụng cụ nhà bếp'
]

// State
const selectedCategory = ref('Thời trang nam')
const sortOption = ref('default')
const priceFilter = ref('')
const brandFilter = ref('')

// Select category
const selectCategory = (category) => {
  selectedCategory.value = category
  brandFilter.value = ''
  priceFilter.value = ''
  sortOption.value = 'default'
}

// Filter by category
const categoryProducts = computed(() =>
  store.products.filter((p) => p.category === selectedCategory.value)
)

// Unique brands in selected category
const uniqueBrands = computed(() => {
  const brands = categoryProducts.value.map((p) => p.brand)
  return [...new Set(brands)]
})

// Final filtered + sorted product list
const filteredAndSortedProducts = computed(() => {
  let result = [...categoryProducts.value]

  // Filter by price
  if (priceFilter.value) {
    const [min, max] = priceFilter.value.split('-')
    result = result.filter((p) => {
      const price = p.price
      return (!min || price >= Number(min) * 1000) && (!max || price <= Number(max) * 1000)
    })
  }

  // Filter by brand
  if (brandFilter.value) {
    result = result.filter((p) => p.brand === brandFilter.value)
  }

  // Sorting
  switch (sortOption.value) {
    case 'nameAsc':
      result.sort((a, b) => a.name.localeCompare(b.name))
      break
    case 'nameDesc':
      result.sort((a, b) => b.name.localeCompare(a.name))
      break
    case 'priceAsc':
      result.sort((a, b) => a.price - b.price)
      break
    case 'priceDesc':
      result.sort((a, b) => b.price - a.price)
      break
  }

  return result
})
</script>

<style scoped>
/* giữ nguyên phần style của bạn như cũ */
.home-wrapper {
  background-color: #f5f5f5;
}

.main-content {
  display: flex;
  max-width: 1200px;
  margin: 2rem auto;
  gap: 2rem;
}

.sidebar {
  width: 250px;
  background-color: #ffffff;
  border-radius: 16px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05);
  padding: 1.5rem;
  flex-shrink: 0;
}

.sidebar-title {
  font-size: 1.4rem;
  font-weight: bold;
  margin-bottom: 1rem;
  color: #d63447;
}

.category-list {
  list-style: none;
  padding: 0;
  margin: 0 0 1.5rem 0;
}

.category-list li {
  padding: 8px 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.category-list li:hover,
.category-list li.active {
  background-color: #f1f1f1;
  font-weight: bold;
  color: #d63447;
}

.filter-section {
  margin-top: 1.5rem;
}

.filter-section h4 {
  margin-bottom: 0.5rem;
  font-size: 1rem;
  font-weight: bold;
}

.filter-section select {
  width: 100%;
  padding: 6px 10px;
  margin-bottom: 1rem;
  border-radius: 6px;
  border: 1px solid #ccc;
}

.product-section {
  flex: 1;
  padding: 2rem;
  background-color: #ffffff;
  border-radius: 16px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
}

.section-title {
  font-size: 1.8rem;
  font-weight: bold;
  color: #d63447;
  text-align: center;
  margin-bottom: 1.5rem;
  border-bottom: 2px solid #d63447;
  padding-bottom: 0.5rem;
}
</style>  