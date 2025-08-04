<template>
  <div class="gioi-thieu-container">
    <section class="intro-banner">
      <div class="intro-text">
        <h1>Chào mừng đến với <span class="highlight">My-Store</span></h1>
        <p>
          My-Store là nơi mang đến cho bạn những sản phẩm chất lượng, giá cả hợp lý và dịch vụ chăm sóc khách hàng tận tâm.
        </p>
      </div>
      <img
        src="@/assets/store-banner.png"
        alt="About Banner"
        class="banner-image"
      >
    </section>

    <section class="values-section">
      <h2>Giá trị cốt lõi</h2>
      <div class="values">
        <div class="value-card">
          <img
            src="@/assets/quality.png"
            alt="Chất lượng"
          >
          <h3>Chất lượng</h3>
          <p>Chúng tôi luôn đặt chất lượng lên hàng đầu trong từng sản phẩm.</p>
        </div>
        <div class="value-card">
          <img
            src="@/assets/service.png"
            alt="Dịch vụ"
          >
          <h3>Dịch vụ</h3>
          <p>Dịch vụ chăm sóc khách hàng chu đáo, tận tâm, hỗ trợ nhanh chóng.</p>
        </div>
        <div class="value-card">
          <img
            src="@/assets/innovation.jpg"
            alt="Đổi mới"
          >
          <h3>Đổi mới</h3>
          <p>Không ngừng sáng tạo để mang lại trải nghiệm mua sắm tốt nhất.</p>
        </div>
      </div>
    </section>

    <section class="contact-section">
      <h2>Liên hệ với chúng tôi</h2>
      <p>Nếu bạn có bất kỳ câu hỏi nào, hãy liên hệ qua email: <strong>support@mystore.com</strong> hoặc hotline: <strong>1900 9999</strong>.</p>
    </section>
  </div>
</template>

<script setup>
// Không cần logic động ở đây nếu là trang tĩnh
</script>

<style scoped>
.gioi-thieu-container {
  padding: 2rem;
  font-family: Arial, sans-serif;
  line-height: 1.6;
  color: #333;
}

.intro-banner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  margin-bottom: 3rem;
  gap: 2rem;
}

.intro-text {
  flex: 1;
}

.intro-text h1 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.intro-text .highlight {
  color: #1abc9c;
}

.intro-text p {
  font-size: 1.1rem;
  color: #555;
}

.banner-image {
  flex: 1;
  max-width: 100%;
  border-radius: 12px;
}

.values-section {
  text-align: center;
  margin-bottom: 3rem;
}

.values {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 2rem;
  margin-top: 1.5rem;
}

.value-card {
  background: #f9f9f9;
  padding: 1.5rem;
  border-radius: 10px;
  width: 260px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  transition: transform 0.2s ease;
}

.value-card:hover {
  transform: translateY(-5px);
}

.value-card img {
  width: 60px;
  margin-bottom: 1rem;
}

.value-card h3 {
  color: #1abc9c;
  margin-bottom: 0.5rem;
}

.contact-section {
  background: #1abc9c;
  color: white;
  padding: 2rem;
  border-radius: 10px;
  text-align: center;
}

.contact-section h2 {
  margin-bottom: 1rem;
}
</style>
