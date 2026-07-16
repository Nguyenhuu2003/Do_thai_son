# Portfolio — Do Thai Son (UX/UI Designer)

Website portfolio dạng cuộn xem PDF, lấy cảm hứng từ layout của
`design-portfolio-web-seven.vercel.app`, dùng nội dung từ file
`Portfolio_Do_Thai_Son_UIUX.pdf` gốc.

Đây là site tĩnh thuần HTML/CSS/JS — không cần build step, không cần
framework, nên deploy lên Vercel cực nhanh.

## Cấu trúc thư mục

```
site/
├── index.html          # trang chính
├── styles.css
├── script.js           # render danh sách trang + mục lục, theo dõi cuộn
├── favicon.svg
├── vercel.json          # cache header cho ảnh & pdf
├── portfolio.pdf        # bản PDF tải xuống (đã nén ảnh, ~13MB)
└── assets/
    └── pages/
        ├── page-01.webp # 29 trang portfolio, xuất từ PDF gốc ở 150dpi
        ├── page-02.webp
        └── ...
```

## Deploy lên Vercel

**Cách 1 — qua GitHub (khuyên dùng):**
1. Tạo repo GitHub mới, push toàn bộ thư mục `site/` lên (đổi tên repo tuỳ ý).
2. Vào [vercel.com](https://vercel.com) → **Add New → Project** → chọn repo vừa tạo.
3. Framework Preset chọn **Other** (site tĩnh, không cần build command / output directory).
4. Bấm **Deploy** — xong sau ~30 giây.

**Cách 2 — qua Vercel CLI (nhanh, không cần GitHub):**
```bash
npm i -g vercel
cd site
vercel        # deploy bản preview
vercel --prod # deploy bản chính thức
```

## Tuỳ chỉnh nội dung

- **Đổi tiêu đề từng trang / nhóm mục:** sửa mảng `PAGES` ở đầu file
  `script.js` (mỗi trang có `title` và `group`).
- **Đổi thông tin liên hệ ở mục lục:** sửa phần `.toc-footer` trong
  `index.html`.
- **Đổi màu accent:** sửa biến `--accent` trong `styles.css` (đang là
  `#c9ff3d`).
- **Cập nhật lại ảnh nếu portfolio PDF thay đổi:** render lại từng trang
  PDF thành ảnh (150dpi) rồi convert sang `.webp`, đặt tên
  `page-01.webp`, `page-02.webp`, ... vào `assets/pages/`. Số lượng
  trang trong `PAGES` (script.js) phải khớp với số ảnh.

## Ghi chú

- Ảnh các trang đã được nén từ file PDF gốc (~123MB) xuống còn khoảng
  4.5MB tổng cộng (webp, chất lượng 82%) để tải nhanh.
- File `portfolio.pdf` tải xuống là bản dựng lại từ các trang ảnh
  (~13MB) để phù hợp giới hạn dung lượng của GitHub/Vercel — chất lượng
  hiển thị gần như file gốc.
