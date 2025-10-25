# Hướng Dẫn Cài Đặt

## Yêu Cầu Hệ Thống

Trước khi cài đặt project, hãy đảm bảo bạn đã cài đặt:

1. **Node.js** (version 18.0 hoặc cao hơn)

   - Download tại: https://nodejs.org/
   - Kiểm tra version: `node --version`

2. **npm** (thường đi kèm với Node.js)
   - Kiểm tra version: `npm --version`

## Các Bước Cài Đặt

### 1. Clone Project

```bash
git clone <repository-url>
cd "website bán trà sữa"
```

### 2. Cài Đặt Dependencies

```bash
npm install
```

### 3. Chạy Development Server

```bash
npm run dev
```

### 4. Mở Trình Duyệt

Mở http://localhost:3000 để xem website

## Các Lệnh Khác

- **Build cho production**: `npm run build`
- **Start production server**: `npm start`
- **Run linting**: `npm run lint`

## Nếu Gặp Lỗi

### 1. Lỗi "npm không được nhận diện"

- Kiểm tra lại cài đặt Node.js
- Restart terminal/command prompt
- Thử với quyền administrator

### 2. Lỗi port 3000 đang được sử dụng

```bash
# Kill process đang dùng port 3000
npx kill-port 3000
# Hoặc chạy với port khác
npm run dev -- -p 3001
```

### 3. Lỗi dependencies

```bash
# Xóa node_modules và package-lock.json
rm -rf node_modules package-lock.json
# Cài đặt lại
npm install
```

## Deployment

### Vercel (Khuyến khích)

1. Push code lên GitHub
2. Kết nối repository với Vercel
3. Auto-deploy khi có thay đổi

### Netlify

1. Build command: `npm run build`
2. Publish directory: `.next`
3. Auto-deploy khi có thay đổi

## Hỗ Trợ

Nếu gặp vấn đề, vui lòng:

1. Kiểm tra log error chi tiết
2. Tìm kiếm trên Google với error message
3. Liên hệ team hỗ trợ

---

**Lưu ý**: Project này yêu cầu Node.js và npm để chạy. Nếu chưa cài đặt, hãy tải và cài đặt Node.js từ link chính thức.
