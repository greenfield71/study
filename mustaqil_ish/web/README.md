# Afisha — web

React + Vite. Backend API'ga `fetch` orqali ulanadi (`src/api.js`).

## Ishga tushirish

Avval backend ishlab turgan bo'lishi kerak (`http://localhost:3000`).

```bash
npm install
npm run dev        # http://localhost:5173
```

## Sahifalar

| Manzil | Sahifa |
|---|---|
| `/` | Tadbirlar ro'yxati |
| `/events/:id` | Tadbir tafsiloti, ro'yxatdan o'tish, ishtirokchilar |
| `/events/new` | Tadbir qo'shish |
| `/events/:id/edit` | Tadbirni tahrirlash |
| `/stats` | Statistika |

## Tuzilma

```
src/api.js              backend bilan ishlash (fetch)
src/format.js           sanani formatlash
src/pages/              sahifalar
src/components/         Header, EventCard, ProgressBar, Field, StatCard, Cover
src/App.css             barcha stillar (ranglar Figma'dan)
```

Joylar to'lganda (`isFull`) kartochkada "Joylar to'ldi" belgisi chiqadi, tafsilot sahifasida forma va tugma o'chadi.
Backend ham 400 qaytaradi, xabar formaning ostida ko'rsatiladi.
