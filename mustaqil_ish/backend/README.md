# Afisha API — backend

Tadbirlar afishasi loyihasining backend qismi: Express + Prisma + SQLite, JWT bilan kirish.

## Ishga tushirish

```bash
npm install
cp .env.example .env          # Windows'da: copy .env.example .env
npx prisma migrate dev        # bazani yaratadi
npm run seed                  # demo ma'lumotlar: 6 ta tadbir + admin foydalanuvchi
npm run dev                   # http://localhost:3000
```

Demo foydalanuvchi: **admin@afisha.uz / admin123**

## Tuzilma

```
server.js                 Express ilova, xato middleware'i
db.js                     Prisma klient
routes/                   URL → controller (router qatlami)
controllers/              so'rovni o'qiydi, javob qaytaradi
services/                 biznes-logika va baza bilan ishlash
middlewares/auth.js       JWT tokenni tekshiradi
validators/schemas.js     zod sxemalari va validate() middleware
utils/HttpError.js        status kodli xato
prisma/schema.prisma      User, Event va Registration modellari
prisma/seed.js            demo ma'lumotlar
prisma/schema.dbml        DB diagramma (dbdiagram.io uchun)
prisma/migrations/        migratsiyalar: init, auth
```

So'rov yo'li: `routes → auth (kerak bo'lsa) → validate (zod) → controller → service → Prisma → SQLite`.

## Modellar

- **User**: name, email (unique), password (bcrypt hash)
- **Event**: title, description, date, location, capacity
- **Registration**: fullName, email, eventId (Event'ga bog'langan, `onDelete: Cascade`)

Bitta email bitta tadbirga faqat bir marta yozila oladi (`@@unique([eventId, email])`).

## Kirish (JWT)

1. `POST /api/auth/login` email va parol bilan → javobda `token`.
2. Himoyalangan so'rovlarga sarlavha qo'shiladi: `Authorization: Bearer <token>`.
3. `middlewares/auth.js` tokenni `JWT_SECRET` bilan tekshiradi. Yo'q yoki yaroqsiz bo'lsa **401**.

Parollar bazada ochiq holda emas, `bcryptjs` bilan hash qilingan holda saqlanadi.
Qoida: **ko'rish hamma uchun ochiq, o'zgartirish faqat tizimga kirganlar uchun**. Tadbirga yozilish ham hamma uchun ochiq.

## Endpointlar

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

## O'ziga xos imkoniyat: joylar to'lganda ro'yxatni yopish

`services/registration.service.js` → `create()`:

1. Tadbir topiladi, topilmasa **404**.
2. Yozilganlar soni sanaladi. `count >= capacity` bo'lsa **400**: "Joylar to'lgan, ro'yxatdan o'tish yopilgan".
3. Shu email bilan yozilgan bo'lsa **409**.
4. Hammasi joyida bo'lsa yozuv yaratiladi.

Tekshiruv va yozish bitta `prisma.$transaction` ichida bajariladi, shuning uchun bir vaqtda kelgan ikki so'rov oxirgi joyni ikkalasi ham egallay olmaydi.

Qo'shimcha: tadbir sig'imini allaqachon yozilganlar sonidan kam qilib bo'lmaydi (`event.service.js` → `update()`).

## Deploy (Render)

Internetdagi manzil: https://afisha-api-jo13.onrender.com/api

- Root Directory: `mustaqil_ish/backend`
- Build: `npm install && npx prisma generate && npx prisma migrate deploy && npm run seed`
- Start: `npm start` (`PORT` ni Render o'zi beradi)
- Environment: `DATABASE_URL=file:./dev.db`, `JWT_SECRET`, `JWT_EXPIRES_IN=7d`

Bepul tarifda server 15 daqiqa so'rovsiz qolsa uxlaydi va SQLite bazasi seed holatiga qaytadi.

## Postman

`Afisha.postman_collection.json` faylini Postman'ga import qiling. Avval **Auth → Kirish (login)** so'rovini yuboring: token avtomatik saqlanadi va qolgan so'rovlarga qo'shiladi.
