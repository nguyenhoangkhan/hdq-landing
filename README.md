# HDQ Solution Landing Page

Landing page chính thức của Công Ty Cổ Phần HDQ Solution (`hdqsolution.com`), xây dựng với Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, GSAP 3.15 và Motion.

## Yêu cầu hệ thống

- Node.js >= 20
- npm >= 10

## Cài đặt & Chạy local

```bash
npm install
cp .env.example .env.local
# Cập nhật LEAD_WEBHOOK_URL trong .env.local
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000) trên trình duyệt.

## Kiểm tra & Build

```bash
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

## Biến môi trường

| Biến | Bắt buộc | Mô tả |
| --- | --- | --- |
| `LEAD_WEBHOOK_URL` | Có (khi gửi form) | URL webhook nhận dữ liệu JSON từ form báo giá nhanh (`POST /api/lead`). Nếu thiếu biến này, API trả về HTTP `503`. |
