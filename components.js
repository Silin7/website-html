// Header 组件
const AppHeader = {
  template: `
    <header>
      <div class="container nav">
        <div class="logo">Catalyst</div>
        <div class="menu">
          <a href="#">Products</a>
          <a href="#">Solutions</a>
          <a href="#">Resources</a>
          <a href="#">Contact</a>
        </div>
      </div>
    </header>
  `
};

// Footer 组件
const AppFooter = {
  template: `
    <footer>
      <div class="container footer-grid">
        <div>© 2026 Catalyst Clone</div>
        <div>
          <i class="fa fa-facebook"></i>
          <i class="fa fa-twitter"></i>
        </div>
      </div>
    </footer>
  `
};

// 导出组件供主应用使用
window.AppHeader = AppHeader;
window.AppFooter = AppFooter;
