# Afisha API — backend

Tadbirlar afishasi loyihasining backend qismi: Express + Prisma + SQLite.

## Ishga tushirish

```bash
npm install
cp .env.example .env          # Windows'da: copy .env.example .env
npx prisma migrate dev        # bazani yaratadi
npm run seed                  # demo ma'lumotlar (6 ta tadbir)
npm run dev                   # http://localhost:3000
```

## Tuzilma

```
server.js                 Express ilova, xato middleware'i
db.js                     Prisma klient
routes/                   URL → controller (router qatlami)
controllers/              so'rovni o'qiydi, javob qaytaradi
services/                 biznes-logika va baza bilan ishlash
validators/schemas.js     zod sxemalari va validate() middleware
utils/HttpError.js        status kodli xato
prisma/schema.prisma      Event va Registration modellari
prisma/seed.js            demo ma'lumotlar
```

So'rov yo'li: `routes → validate (zod) → controller → service → Prisma → SQLite`.

## Modellar

- **Event**: title, description, date, location, capacity
- **Registration**: fullName, email, eventId (Event'ga bog'langan, `onDelete: Cascade`)

Bitta email bitta tadbirga faqat bir marta yozila oladi (`@@unique([eventId, email])`).

## Endpointlar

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

## O'ziga xos imkoniyat: joylar to'lganda ro'yxatni yopish

`services/registration.service.js` → `create()`:

1. Tadbir topiladi, topilmasa **404**.
2. Yozilganlar soni sanaladi. `count >= capacity` bo'lsa **400**: "Joylar to'lgan, ro'yxatdan o'tish yopilgan".
3. Shu email bilan yozilgan bo'lsa **409**.
4. Hammasi joyida bo'lsa yozuv yaratiladi.

Tekshiruv va yozish bitta `prisma.$transaction` ichida bajariladi, shuning uchun bir vaqtda kelgan ikki so'rov oxirgi joyni ikkalasi ham egallay olmaydi.

Qo'shimcha: tadbir sig'imini allaqachon yozilganlar sonidan kam qilib bo'lmaydi (`event.service.js` → `update()`).

## Postman

`Afisha.postman_collection.json` faylini Postman'ga import qiling. `baseUrl` o'zgaruvchisi: `http://localhost:3000/api`.
