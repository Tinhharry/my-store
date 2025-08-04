<template>
  <div>
    <AppHeader />
    <main>
      <h1>Khuyến mãi</h1>
      <p>Khám phá các chương trình khuyến mãi hấp dẫn đang diễn ra!</p>
    </main>
  </div>
</template>

<script>
import AppHeader from '@/components/AppHeader.vue';

export default {
  name: 'PageKhuyenMai',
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
