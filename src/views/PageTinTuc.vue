<template>
  <div>
    <AppHeader />
    <main>
      <h1>Tin tức</h1>
      <p>Cập nhật những tin tức mới nhất về sản phẩm và thị trường.</p>
    </main>
  </div>
</template>

<script>
import AppHeader from '@/components/AppHeader.vue'

export default {
  name: 'PageTinTuc', // tên mới, có 2 từ
  components: {
    AppHeader
  }
}
</script>

<style scoped>
main {
  padding: 20px;
}
</style>
