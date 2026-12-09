# manzilnguyen.github.io

Trang web giới thiệu cá nhân & Blog kỹ thuật song ngữ **Việt – Anh** của **Nguyễn Đức Mạnh (`@manzilnguyen`)**.

- **Lĩnh vực:** AI / Computer Vision · Phát triển Phần mềm & Web · An toàn thông tin · Phát triển Game
- **Website (GitHub Pages):** `https://manzilnguyen.github.io`
- **LinkedIn:** [Đức Mạnh](https://www.linkedin.com/in/%C4%91%E1%BB%A9c-m%E1%BA%A1nh-39bb3b20a/)
- **Email:** `nguyenducmanh061811@gmail.com`

---

## 1. Đưa website lên GitHub (`https://manzilnguyen.github.io`)

1. Tạo một **Public Repository** mới trên tài khoản `manzilnguyen` đặt tên chính xác là **`manzilnguyen.github.io`** (không tích chọn khởi tạo README).
2. Đẩy mã nguồn từ `d:\manzil`:
   ```powershell
   cd d:\manzil
   git push -u origin main
   ```
3. Kiểm tra **Settings → Pages** của repo là `Deploy from a branch` → `main` / `(root)`. Sau 1–2 phút trang web sẽ hoạt động tại **`https://manzilnguyen.github.io`**.

---

## 2. Đăng bài viết Blog (kèm ảnh) an toàn — Cách 3B (Chỉ chạy trên máy bạn)

- File `editor.html` **đã được thêm vào `.gitignore`** và gỡ hoàn toàn mọi nút liên kết trên trang chủ → trên mạng công khai **không hề có đường dẫn đăng bài** (`manzilnguyen.github.io/editor.html` sẽ báo **404**).
- Để viết, chèn ảnh và xuất bản bài viết trực tiếp từ máy tính cá nhân của bạn:
  1. Tạo **GitHub Fine-grained Personal Access Token** (chỉ làm 1 lần):
     - Vào **GitHub → Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
     - Chọn **Only select repositories → `manzilnguyen.github.io`**.
     - Ở **Repository permissions → Contents** chọn **Read and write** → tạo và sao chép token.
  2. Mở trực tiếp file cục bộ `d:\manzil\editor.html` bằng trình duyệt (Chrome / Edge).
  3. Nhập Token để xác thực đúng tài khoản `@manzilnguyen`.
  4. Soạn bài song ngữ VI/EN, thêm **Ảnh bìa** hoặc **Ảnh minh họa** (chọn file, kéo thả hoặc **dán ảnh chụp màn hình bằng `Ctrl+V`** trực tiếp vào khung viết — tự động nén sang `.webp` gọn nhẹ).
  5. Bấm **Xuất bản lên GitHub ngay**: công cụ tự đẩy ảnh vào `posts/images/<slug>/`, đẩy file `.md` và tự cập nhật `posts/posts.json`. Có thể **Sửa** hoặc **Xóa** các bài đã đăng ngay trong giao diện này.

---

## 3. Tùy chỉnh nội dung cá nhân & dự án

- `js/i18n.js` — Toàn bộ nội dung giới thiệu, 4 lĩnh vực và 6 dự án (song ngữ VI / EN).
- `css/styles.css` — Hệ màu Dark / Light Mode và bố cục đa thiết bị.
