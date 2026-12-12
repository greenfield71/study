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
| `/login` | Kirish va ro'yxatdan o'tish |
| `/events/:id` | Tadbir tafsiloti, ro'yxatdan o'tish, ishtirokchilar |
| `/events/new` | Tadbir qo'shish (faqat kirganlar) |
| `/events/:id/edit` | Tadbirni tahrirlash (faqat kirganlar) |
| `/stats` | Statistika |

## Tuzilma

```
src/api.js              backend bilan ishlash (fetch), token Authorization sarlavhasida
src/auth.jsx            AuthContext: user, login, signup, logout (token localStorage'da)
src/format.js           sanani formatlash
src/pages/              sahifalar
src/components/         Header, EventCard, ProgressBar, Field, StatCard, Cover, RequireAuth
src/App.css             barcha stillar (ranglar Figma'dan)
```

Joylar to'lganda (`isFull`) kartochkada "Joylar to'ldi" belgisi chiqadi, tafsilot sahifasida forma va tugma o'chadi.
Backend ham 400 qaytaradi, xabar formaning ostida ko'rsatiladi.

## Kirish

Demo: **admin@afisha.uz / admin123**. Kirgandan keyin token `localStorage`'da saqlanadi va har bir so'rovga qo'shiladi.
Kirmagan foydalanuvchi tadbirlarni ko'radi va ularga yozila oladi, lekin qo'shish, tahrirlash va o'chirish tugmalari ko'rinmaydi.
`RequireAuth` himoyalangan sahifalarni kirish sahifasiga yo'naltiradi. Token muddati o'tsa, foydalanuvchi avtomatik chiqariladi.
