import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', {
  state: () => ({
    cart: []
  }),

  getters: {
    total: (state) =>
      state.cart.reduce((sum, item) => sum + item.totalPrice * item.quantity, 0)
  },

  actions: {
    clearCart() {
      this.cart = []
    },

    updateQuantity(index, quantity) {
      if (this.cart[index]) {
        this.cart[index].quantity = quantity
      }
    },

    addToCart(product, selectedOption) {
      const totalPrice = product.price + (selectedOption?.extra || 0)
      const uniqueKey = `${product.id}_${selectedOption?.label || 'default'}`

      const existing = this.cart.find(
        (item) => item.uniqueKey === uniqueKey
      )

      if (existing) {
        existing.quantity += 1
      } else {
        this.cart.push({
          ...product,
          option: selectedOption,
          totalPrice,
          uniqueKey,
          quantity: 1
        })
      }
    },

    removeItem(id) {
      this.cart = this.cart.filter(item => item.id !== id)
    }
  }
})
