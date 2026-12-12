# Afisha — mobile

React Native + Expo (Expo Router, TypeScript). Xuddi shu backend API'ga ulanadi.

## Ishga tushirish

1. Backend ishlab turgan bo'lsin (`npm run dev`, port 3000).
2. Telefon va kompyuter **bitta Wi-Fi** tarmog'ida bo'lsin.
3. Telefonga **Expo Go** ilovasini o'rnating.

```bash
npm install
npx expo start
```

QR kodni Expo Go orqali skanerlang. Brauzerda ko'rish uchun terminalda `w` bosing.

## Backend manzili

`src/config.ts` kompyuterning IP manzilini Expo'dan avtomatik oladi (`Constants.expoConfig.hostUri`).
Ishlamasa, o'sha faylda IP'ni qo'lda yozing (`ipconfig` buyrug'i bilan bilib olinadi).

## Tuzilma (Expo Router)

```
src/app/_layout.tsx          ildiz Stack: tablar + ustidan ochiladigan sahifalar
src/app/(tabs)/_layout.tsx   pastki tablar (components/app-tabs.tsx)
src/app/(tabs)/index.tsx     Tadbirlar ro'yxati
src/app/(tabs)/stats.tsx     Statistika
src/app/event/[id].tsx       Tadbir tafsiloti, ro'yxatdan o'tish, ishtirokchilar
src/app/add.tsx              Tadbir qo'shish (faqat kirganlar)
src/app/login.tsx            Kirish va ro'yxatdan o'tish
src/auth.tsx                 AuthContext: user, login, signup, logout
src/api.ts                   backend bilan ishlash (fetch)
src/components/              EventCard, ProgressBar, Field, AppButton
src/constants/colors.ts      Figma ranglari
```

## Kirish

Demo: **admin@afisha.uz / admin123**. Token xotirada (`src/api.ts`) saqlanadi va har bir so'rovga `Authorization: Bearer` sarlavhasi bilan qo'shiladi.
Ilova qayta ishga tushirilsa, qaytadan kirish kerak bo'ladi.
