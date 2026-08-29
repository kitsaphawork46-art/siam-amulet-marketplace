# SIAM AMULET

Marketplace ต้นแบบสำหรับซื้อขายและเช่าบูชาพระเครื่อง พัฒนาด้วย Next.js 16 App Router, TypeScript, Tailwind CSS 4 และ Lucide React

## เริ่มใช้งาน

```bash
npm install
npm run dev
```

เปิด `http://localhost:3000`

## เส้นทางหลัก

- `/` — หน้า Marketplace
- `/products` — ค้นหา กรอง และเรียงสินค้า
- `/products/1` — รายละเอียดสินค้าและแกลเลอรี
- `/cart` — ตะกร้าสินค้า
- `/checkout` — Mock checkout flow
- `/login`, `/register` — หน้าสมาชิก
- `/seller/dashboard` — ภาพรวมร้านค้า
- `/seller/add-product` — ฟอร์มลงประกาศ

ข้อมูลทั้งหมดเป็น mock data ใน `data/products.ts` และภาพสินค้าอยู่ใน `public/images` จึงสามารถเปลี่ยนเป็น API หรือฐานข้อมูลจริงได้ภายหลัง
