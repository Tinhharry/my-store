<template>
  <div>
    <AppHeader />
    <main>
      <h1>Dịch vụ</h1>
      <p>Chúng tôi cung cấp đa dạng các dịch vụ hỗ trợ khách hàng.</p>
    </main>
  </div>
</template>

<script>
import AppHeader from '@/components/AppHeader.vue';

export default {
  name: 'PageDichVu',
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
