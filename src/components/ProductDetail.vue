<template>
  <div class="product-detail-container">
    <div class="product-detail">
      <h1 class="title">{{ product.name }}</h1>
      <div class="detail-body">
        <img :src="product.image" alt="Product Image" class="product-image" />

        <div class="info-section">
          <p><strong>Thương hiệu:</strong> {{ product.brand }}</p>
          <p><strong>Danh mục:</strong> {{ product.category }}</p>
          <p class="price">Giá: {{ formatPrice(finalPrice) }}</p>

          <p class="description">{{ product.description }}</p>

          <!-- Tùy chọn phiên bản hoặc size -->
          <div v-if="product.options && product.options.length" class="option-group">
            <label>Chọn phiên bản / size:</label>
            <select v-model="selectedOption">
              <option disabled value="">-- Chọn --</option>
              <option v-for="opt in product.options" :key="opt.label" :value="opt">
                {{ opt.label }} ({{ opt.extra > 0 ? '+ ' + formatPrice(opt.extra) : 'Không thêm' }})
              </option>
            </select>
          </div>

          <!-- Màu sắc -->
          <div class="option-group">
            <label>Chọn màu:</label>
            <select v-model="selectedColor">
              <option disabled value="">-- Chọn màu --</option>
              <option v-for="color in availableColors" :key="color" :value="color">{{ color }}</option>
            </select>
          </div>

          <!-- Nút thêm -->
          <button class="add-to-cart" @click="handleAddToCart">Thêm vào giỏ hàng</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { ref, computed } from 'vue'
import { allProducts } from '@/store/product.js'
import { useAuthStore } from '@/store/auth'
import { useCartStore } from '@/store/CartStore'

const authStore = useAuthStore()
const cartStore = useCartStore()

const route = useRoute()
const productId = parseInt(route.params.id)
const product = allProducts.find((p) => p.id === productId) || {}

const selectedColor = ref('')
const selectedOption = ref(null)

const isFashion = computed(() =>
  product.category?.toLowerCase().includes('thời trang')
)

const availableColors = computed(() =>
  isFashion.value
    ? ['Trắng', 'Đen', 'Xanh', 'Đỏ']
    : ['Đen', 'Trắng', 'Bạc', 'Xanh dương']
)

const finalPrice = computed(() =>
  product.price + (selectedOption.value?.extra || 0)
)

const formatPrice = (price) =>
  price.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' })

const handleAddToCart = () => {
  if (!authStore.currentUser) {
    alert('Vui lòng đăng nhập để thêm vào giỏ hàng.')
    return
  }

  if (!selectedOption.value || !selectedColor.value) {
    alert('Vui lòng chọn phiên bản / size và màu sắc trước khi thêm vào giỏ.')
    return
  }

  cartStore.addToCart({
    ...product,
    selectedColor: selectedColor.value,
    selectedOption: selectedOption.value.label,
    price: finalPrice.value
  })

  alert('Đã thêm vào giỏ hàng.')
}
</script>

<style scoped>
.product-detail-container {
  display: flex;
  justify-content: center;
  padding: 40px 16px;
  background-color: #f9f9f9;
}

.product-detail {
  background-color: #fff;
  padding: 32px;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
  max-width: 900px;
  width: 100%;
}

.title {
  font-size: 28px;
  font-weight: bold;
  margin-bottom: 24px;
  text-align: center;
  color: #333;
}

.detail-body {
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  align-items: flex-start;
}

.product-image {
  width: 320px;
  height: 320px;
  object-fit: cover;
  border-radius: 8px;
  border: 1px solid #ddd;
  flex-shrink: 0;
}

.info-section {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.price {
  font-size: 20px;
  font-weight: bold;
  color: #e53935;
}

.description {
  font-size: 15px;
  color: #555;
  margin-top: 8px;
}

.option-group {
  display: flex;
  flex-direction: column;
  margin-top: 12px;
}

.option-group label {
  font-weight: 500;
  margin-bottom: 4px;
}

select {
  padding: 6px 12px;
  border-radius: 6px;
  border: 1px solid #ccc;
  background-color: white;
  width: 180px;
}

.add-to-cart {
  margin-top: 20px;
  background-color: #007bff;
  color: white;
  padding: 10px 16px;
  border: none;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.3s;
  width: fit-content;
}

.add-to-cart:hover {
  background-color: #0056b3;
}
</style>
