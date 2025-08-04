import { defineStore } from 'pinia'

export const useCategoryStore = defineStore('category', {
  state: () => ({
    categories: ['Thời trang nam', 'Thời trang nữ', 'Phụ kiện']
  }),
  getters: {
    getCategories(state) {
      return state.categories
    }
  },
  actions: {
    fetchCategories() {
      // Có thể fetch từ API ở đây trong tương lai
      // Ví dụ giả lập: giữ nguyên danh sách hiện tại
      console.log('Danh mục đã được load.')
    }
  }
})
