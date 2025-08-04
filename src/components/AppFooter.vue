<template>
  <footer class="footer">
    <div class="footer-container">
      <!-- Cột 1: Logo & mô tả -->
      <div class="footer-column">
        <h2 class="logo">
          My-Store
        </h2>
        <p>Cửa hàng bán hàng trực tuyến uy tín, giao hàng toàn quốc, chất lượng đảm bảo.</p>
      </div>

      <!-- Cột 2: Liên kết nhanh -->
      <div class="footer-column">
        <h3>Liên kết nhanh</h3>
        <ul>
          <li><a href="#">Trang chủ</a></li>
          <li><a href="#">Sản phẩm</a></li>
          <li><a href="#">Giỏ hàng</a></li>
          <li><a href="#">Liên hệ</a></li>
        </ul>
      </div>

      <!-- Cột 3: Hỗ trợ -->
      <div class="footer-column">
        <h3>Hỗ trợ khách hàng</h3>
        <ul>
          <li><a href="#">Hỏi đáp</a></li>
          <li><a href="#">Chính sách bảo hành</a></li>
          <li><a href="#">Chính sách đổi trả</a></li>
          <li><a href="#">Vận chuyển & Giao hàng</a></li>
        </ul>
      </div>

      <!-- Cột 4: Kết nối -->
      <div class="footer-column">
        <h3>Kết nối với chúng tôi</h3>
        <div class="social-icons">
          <a href="#"><i class="fab fa-facebook-f" /></a>
          <a href="#"><i class="fab fa-youtube" /></a>
          <a href="#"><i class="fab fa-instagram" /></a>
          <a href="#"><i class="fab fa-tiktok" /></a>
        </div>
      </div>
    </div>

    <div class="footer-bottom">
      <p>&copy; 2025 My-Store. Đã đăng ký bản quyền.</p>
    </div>
  </footer>
</template>

<script setup>
// Không cần script cho footer tĩnh
</script>

<style scoped>
.footer {
  background-color: tomato;
  color: white;
  padding: 2rem 1rem 1rem;
  font-family: 'Segoe UI', sans-serif;
}

.footer-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 1.5rem;
  max-width: 1200px;
  margin: auto;
}

.footer-column {
  flex: 1 1 200px;
}

.footer-column h3 {
  margin-bottom: 0.75rem;
}

.footer-column ul {
  list-style: none;
  padding: 0;
}

.footer-column ul li {
  margin: 0.5rem 0;
}

.footer-column a {
  color: white;
  text-decoration: none;
}

.footer-column a:hover {
  text-decoration: underline;
}

.logo {
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
}

.social-icons {
  display: flex;
  gap: 1rem;
  font-size: 1.2rem;
}

.social-icons a {
  color: white;
}

.footer-bottom {
  text-align: center;
  margin-top: 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.3);
  padding-top: 1rem;
  font-size: 0.9rem;
}
</style>
