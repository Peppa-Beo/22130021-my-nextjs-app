// app/layout.js (Đã sửa)

import './globals.css'; // Đảm bảo import style toàn cục ở đây
import Header from './components/header.js'; // Đường dẫn phải khớp với vị trí Header.js

export default function RootLayout({ children }) {
  // Logic áp dụng background (từ App.jsx cũ) được chuyển sang CSS, KHÔNG DÙNG inline style
  return (
    <html lang="vi">
      <body>
        {/* Áp dụng class để lấy background-image và style từ globals.css */}
        <div className="portfolio-app">

          {/* Thanh điều hướng cố định (Header) */}
          <Header />

          {/* Nội dung chính: Nơi app/page.js sẽ được render */}
          <main>
            {children}
          </main>

          {/* Footer (từ App.jsx cũ) */}
          <footer>
            <p className="end">© 2025 Peppa Beo. Making with Next.js.</p>
          </footer>
        </div>
      </body>
    </html>
  );
}