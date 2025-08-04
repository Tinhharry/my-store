<template>
  <div>
    <AppHeader />
    <main>
      <h1>Liên hệ</h1>
      <p>Liên hệ với chúng tôi để được tư vấn và hỗ trợ nhanh chóng.</p>
    </main>
  </div>
</template>

<script>
import AppHeader from '@/components/AppHeader.vue';

export default {
  name: 'PageLienHe',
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
