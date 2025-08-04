<template>
  <div class="cart-view">
    <h1>🛒 Giỏ hàng</h1>
    <div v-if="cart.length === 0" class="empty-cart">
      <p>Giỏ hàng trống</p>
    </div>
    <div v-else>
      <ul class="cart-list">
        <li v-for="item in cart" :key="item.id" class="cart-item">
          <img :src="item.image" alt="Hình ảnh sản phẩm" class="product-image" />
          <div class="item-info">
            <h3>{{ item.name }}</h3>
            <p>Giá: {{ formatPrice(item.price) }}</p>
            <div class="quantity-controls">
              <button @click="changeQuantity(item, -1)">-</button>
              <input type="number" v-model.number="item.quantity" @change="updateQuantity(item)" min="1" />
              <button @click="changeQuantity(item, 1)">+</button>
            </div>
            <button @click="removeItem(item.id)" class="remove-btn">❌ Xóa</button>
          </div>
        </li>
      </ul>
      <div class="cart-footer">
        <p><strong>Tổng cộng:</strong> <span class="total">{{ formatPrice(total) }}</span></p>
        <button @click="clearCart" class="clear-btn">🗑️ Xóa tất cả</button>
      </div>
    </div>
  </div>
</template>

<script>
import { useCartStore } from '@/store/CartStore'
import { storeToRefs } from 'pinia'

export default {
  setup() {
    const cartStore = useCartStore()
    const { cart, total } = storeToRefs(cartStore)

    const clearCart = () => {
      cartStore.clearCart()
    }

    const changeQuantity = (item, amount) => {
      const newQuantity = item.quantity + amount
      if (newQuantity >= 1) {
        cartStore.updateQuantity(item.id, newQuantity)
      }
    }

    const updateQuantity = (item) => {
      if (item.quantity < 1) {
        item.quantity = 1
      }
      cartStore.updateQuantity(item.id, item.quantity)
    }

    const removeItem = (id) => {
      cartStore.removeItem(id)
    }

    const formatPrice = (value) => {
      const price = Number(value)
      return isNaN(price) ? '0' : price.toLocaleString('vi-VN') + 'đ'
    }

    return {
      cart,
      total,
      clearCart,
      formatPrice,
      changeQuantity,
      updateQuantity,
      removeItem
    }
  }
}
</script>

<style scoped>
.cart-view {
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;
  font-family: Arial, sans-serif;
}

.empty-cart {
  text-align: center;
  color: #666;
}

.cart-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.cart-item {
  display: flex;
  align-items: center;
  padding: 15px;
  border-bottom: 1px solid #ddd;
}

.product-image {
  width: 100px;
  height: auto;
  object-fit: contain;
  margin-right: 15px;
  border: 1px solid #ccc;
  padding: 5px;
  background-color: #fafafa;
}

.item-info {
  flex-grow: 1;
}

.quantity-controls {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 5px;
}

.quantity-controls input {
  width: 50px;
  text-align: center;
}

.quantity-controls button {
  background-color: #1976d2;
  color: white;
  border: none;
  padding: 5px 10px;
  cursor: pointer;
  font-size: 18px;
  border-radius: 4px;
}

.remove-btn {
  background-color: #f44336;
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 4px;
  cursor: pointer;
  margin-top: 10px;
}

.remove-btn:hover {
  background-color: #d32f2f;
}

.cart-footer {
  margin-top: 20px;
  text-align: right;
}

.total {
  color: #d32f2f;
  font-size: 20px;
  font-weight: bold;
}

.clear-btn {
  background-color: #e53935;
  color: white;
  padding: 10px 16px;
  border: none;
  cursor: pointer;
  border-radius: 4px;
  margin-top: 10px;
  transition: background-color 0.3s ease;
}

.clear-btn:hover {
  background-color: #c62828;
}
</style>
