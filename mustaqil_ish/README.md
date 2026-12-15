# Tadbirlar afishasi

Tadbirlar (nomi, sana, joy, sig'im) e'lon qilinadi, foydalanuvchilar ro'yxatdan o'tadi.
**Joylar to'lganda ro'yxatdan o'tish avtomatik yopiladi.**

Mustaqil ish, 9-loyiha. Muallif: Raximjonov Saidislom.

## Havolalar

- **Figma:** https://www.figma.com/design/ApPXtLKsmZklpDMfINwT2g/Tadbirlar-afishasi
  (Web va Mobile sahifalari, har birida 6 tadan ekran)
- **Backend (internetda, Render):** https://afisha-api-jo13.onrender.com/api
  (masalan: https://afisha-api-jo13.onrender.com/api/events)
- **Mobil ilova:** Android APK (EAS Build) — pastda "Mobile" bo'limiga qarang
- **DB diagramma:** `backend/prisma/schema.dbml` — https://dbdiagram.io/d ga qo'yib ko'riladi

## Tuzilma

```
backend/   Express + Prisma + SQLite (router → controller → service), JWT, Postman collection
web/       React + Vite, react-router, login (JWT)
mobile/    React Native + Expo (Expo Router), login (JWT)
```

Har bir papkada o'zining README'si bor.

## Ishga tushirish

Node.js LTS kerak. Uchta alohida terminal oching.

**1. Backend** (http://localhost:3000)
```bash
cd backend
npm install
cp .env.example .env        # Windows PowerShell: copy .env.example .env
npx prisma migrate dev
npm run seed
npm run dev
```

**2. Web** (http://localhost:5173)
```bash
cd web
npm install
npm run dev
```

**3. Mobile**

Tayyor ilova: Android APK. U internetdagi backend'ga (Render) ulanadi, kompyuter shart emas.
```bash
cd mobile
npm install
npx eas-cli build -p android --profile preview   # APK yig'ish (Expo bulutida), oxirida link va QR chiqadi
```
Ishlab chiqish paytida Expo Go bilan ham ochish mumkin (telefon va kompyuter bitta Wi-Fi'da):
```bash
npx expo start
```

## Deploy (Render)

Backend Render'da bepul tarifda ishlaydi: https://afisha-api-jo13.onrender.com

| Sozlama | Qiymat |
|---|---|
| Root Directory | `mustaqil_ish/backend` |
| Build Command | `npm install && npx prisma generate && npx prisma migrate deploy && npm run seed` |
| Start Command | `npm start` |
| Environment | `DATABASE_URL=file:./dev.db`, `JWT_SECRET`, `JWT_EXPIRES_IN=7d` |

Bepul tarif cheklovlari: 15 daqiqa so'rov bo'lmasa server uxlaydi (birinchi so'rov ~1 daqiqa kutadi),
SQLite bazasi har qayta ishga tushganda seed holatiga qaytadi. GitHub'ga push qilinsa avtomatik qayta deploy bo'ladi.

## Modellar

| Model | Maydonlar |
|---|---|
| User | id, name, email, password (bcrypt hash) |
| Event | id, title, description, date, location, capacity |
| Registration | id, fullName, email, eventId → Event |

Event 1 → N Registration. Bitta email bitta tadbirga faqat bir marta yozila oladi (`@@unique([eventId, email])`).
Tadbir o'chirilsa, uning ro'yxatlari ham o'chadi (`onDelete: Cascade`). Diagramma: `backend/prisma/schema.dbml`.

## API

| Metod | Manzil | Token | Vazifasi |
|---|---|---|---|
| POST | /api/auth/register | — | Ro'yxatdan o'tish, token qaytaradi |
| POST | /api/auth/login | — | Kirish, token qaytaradi |
| GET | /api/auth/me | kerak | Joriy foydalanuvchi |
| GET | /api/events | — | Barcha tadbirlar (+ registeredCount, seatsLeft, isFull) |
| GET | /api/events/:id | — | Bitta tadbir va ishtirokchilari |
| POST | /api/events | kerak | Tadbir qo'shish |
| PUT | /api/events/:id | kerak | Tadbirni tahrirlash |
| DELETE | /api/events/:id | kerak | Tadbirni o'chirish |
| GET | /api/registrations?eventId= | — | Ro'yxatdan o'tganlar |
| GET | /api/registrations/:id | — | Bitta yozuv |
| POST | /api/registrations | — | Tadbirga yozilish |
| PUT | /api/registrations/:id | kerak | Yozuvni tahrirlash |
| DELETE | /api/registrations/:id | kerak | Yozuvni o'chirish |
| GET | /api/stats | — | Statistika |

Demo foydalanuvchi: **admin@afisha.uz / admin123**. Token `Authorization: Bearer <token>` sarlavhasida yuboriladi.

Postman: `backend/Afisha.postman_collection.json`

## O'ziga xos imkoniyat: joylar to'lganda ro'yxatni yopish

`backend/services/registration.service.js` → `create()`:

1. Tadbir topilmasa: **404**
2. Yozilganlar soni sig'imga yetgan bo'lsa: **400** — "Joylar to'lgan, ro'yxatdan o'tish yopilgan"
3. Shu email bilan allaqachon yozilgan bo'lsa: **409**

Tekshiruv va yozish bitta `prisma.$transaction` ichida bajariladi, shuning uchun bir vaqtda kelgan ikki so'rov oxirgi joyni ikkalasi ham egallay olmaydi.
Sig'imni allaqachon yozilganlar sonidan kam qilib bo'lmaydi (`event.service.js` → `update()`).

Web va mobile'da tadbir to'lganda "Joylar to'ldi" belgisi chiqadi, forma va tugma o'chadi.
