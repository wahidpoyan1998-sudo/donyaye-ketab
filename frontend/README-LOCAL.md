چک‌لیست فوری و دستورالعمل اجرای محلی (فارسی)

1) کلون مخزن و رفتن به پوشهٔ frontend:
   git clone https://github.com/wahidpoyan1998-sudo/donyaye-ketab.git
   cd donyaye-ketab/frontend

2) نصب وابستگی‌ها و اجرای توسعه:
   npm install
   cp .env.example .env    # و متغیرها را تنظیم کنید
   npx prisma generate
   npx prisma migrate dev --name init
   npm run dev

3) دسترسی:
   باز کنید http://localhost:3000  (صفحهٔ خانه به فارسی)

توضیحات:
- این scaffold یک پروژهٔ Next.js با Prisma دارد. برای توسعه از SQLite (default .env.example) استفاده می‌شود. برای تولید از PostgreSQL و docker-compose آماده شده است.
- پنل ادمین و APIها به‌صورت اسکلت پیاده‌سازی شده‌اند و در مراحل بعدی کامل خواهند شد.

