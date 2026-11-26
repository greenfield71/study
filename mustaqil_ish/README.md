# Tadbirlar afishasi

Tadbirlar (nomi, sana, joy, sig'im) e'lon qilinadi, foydalanuvchilar ro'yxatdan o'tadi.
**Joylar to'lganda ro'yxatdan o'tish avtomatik yopiladi.**

Mustaqil ish, 9-loyiha. Muallif: Raximjonov Saidislom.

## Havolalar

- **Figma:** https://www.figma.com/design/ApPXtLKsmZklpDMfINwT2g/Tadbirlar-afishasi
  (Web va Mobile sahifalari, har birida 6 tadan ekran)

## Tuzilma

```
backend/   Express + Prisma + SQLite (router → controller → service), Postman collection
web/       React + Vite, react-router
mobile/    React Native + Expo (Expo Router)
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

**3. Mobile** (Expo Go ilovasi orqali, telefon va kompyuter bitta Wi-Fi'da)
```bash
cd mobile
npm install
npx expo start
```

## Modellar

| Model | Maydonlar |
|---|---|
| Event | id, title, description, date, location, capacity |
| Registration | id, fullName, email, eventId → Event |

Bitta email bitta tadbirga faqat bir marta yozila oladi. Tadbir o'chirilsa, uning ro'yxatlari ham o'chadi.

## API

| Metod | Manzil | Vazifasi |
|---|---|---|
| GET | /api/events | Barcha tadbirlar (+ registeredCount, seatsLeft, isFull) |
| GET | /api/events/:id | Bitta tadbir va ishtirokchilari |
| POST | /api/events | Tadbir qo'shish |
| PUT | /api/events/:id | Tadbirni tahrirlash |
| DELETE | /api/events/:id | Tadbirni o'chirish |
| GET | /api/registrations?eventId= | Ro'yxatdan o'tganlar |
| GET | /api/registrations/:id | Bitta yozuv |
| POST | /api/registrations | Ro'yxatdan o'tish |
| PUT | /api/registrations/:id | Yozuvni tahrirlash |
| DELETE | /api/registrations/:id | Yozuvni o'chirish |
| GET | /api/stats | Statistika |

Postman: `backend/Afisha.postman_collection.json`

## O'ziga xos imkoniyat: joylar to'lganda ro'yxatni yopish

`backend/services/registration.service.js` → `create()`:

1. Tadbir topilmasa: **404**
2. Yozilganlar soni sig'imga yetgan bo'lsa: **400** — "Joylar to'lgan, ro'yxatdan o'tish yopilgan"
3. Shu email bilan allaqachon yozilgan bo'lsa: **409**

Tekshiruv va yozish bitta `prisma.$transaction` ichida bajariladi, shuning uchun bir vaqtda kelgan ikki so'rov oxirgi joyni ikkalasi ham egallay olmaydi.
Sig'imni allaqachon yozilganlar sonidan kam qilib bo'lmaydi (`event.service.js` → `update()`).

Web va mobile'da tadbir to'lganda "Joylar to'ldi" belgisi chiqadi, forma va tugma o'chadi.
