import { defineStore } from 'pinia'
import { ref } from 'vue'
import { allProducts } from '@/store/product.js'

export const useProductStore = defineStore('ProductStore', () => {
  const products = ref([])

  const fetchProducts = () => {
    products.value = allProducts
  }

  return { products, fetchProducts }
})
