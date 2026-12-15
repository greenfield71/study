# Afisha — mobile

React Native + Expo SDK 58 (Expo Router, TypeScript). Web bilan bir xil backend API'ga ulanadi.

## O'rnatiladigan ilova (Android APK)

Ilova Expo Go'siz, haqiqiy o'rnatiladigan APK sifatida yig'iladi (EAS Build, Expo bulutida):

```bash
npm install
npx eas-cli build -p android --profile preview
```

Build tugagach link va QR kod chiqadi: telefonda ochib APK'ni yuklab olish va o'rnatish kerak
("noma'lum manbalardan o'rnatish"ga ruxsat berib).

Sozlamalar:
- `app.json` — nomi `Afisha`, `android.package: uz.saidislom.afisha`, ikonka va splash rangi `#3B5BDB`,
  `expo-build-properties` → `usesCleartextTraffic: true` (http manzillarga ruxsat)
- `eas.json` — `preview` profili → `buildType: apk`

## Backend manzili

`src/config.ts`:

| Qayerda ishlayapti | Manzil |
|---|---|
| O'rnatilgan APK | https://afisha-api-jo13.onrender.com/api (Render) |
| Expo Go | kompyuter IP'si (Expo'dan avtomatik), port 3000 |
| Brauzer (web) | http://localhost:3000/api |

Ulanib bo'lmasa, ro'yxat ekranida **"Server manzilini o'zgartirish"** tugmasi chiqadi (`src/app/server.tsx`):
u yerda boshqa manzil yozib tekshirish mumkin (masalan, noutbukdagi lokal server).

## Ishlab chiqish (Expo Go)

1. Backend ishlab turgan bo'lsin (`npm run dev`, port 3000).
2. Telefon va kompyuter bitta Wi-Fi tarmog'ida bo'lsin.

```bash
npx expo start
```

QR kodni Expo Go orqali skanerlang. Brauzerda ko'rish uchun terminalda `w` bosing.

## Tuzilma (Expo Router: fayl = ekran)

```
src/app/_layout.tsx          ildiz Stack: tablar + ustidan ochiladigan sahifalar
src/app/(tabs)/_layout.tsx   pastki tablar (components/app-tabs.tsx)
src/app/(tabs)/index.tsx     Tadbirlar ro'yxati
src/app/(tabs)/stats.tsx     Statistika
src/app/event/[id].tsx       Tadbir tafsiloti, ro'yxatdan o'tish, ishtirokchilar
src/app/add.tsx              Tadbir qo'shish (faqat kirganlar)
src/app/login.tsx            Kirish va ro'yxatdan o'tish
src/app/server.tsx           Server manzilini o'zgartirish
src/config.ts                backend manzili
src/auth.tsx                 AuthContext: user, login, signup, logout
src/api.ts                   backend bilan ishlash (fetch)
src/components/              EventCard, ProgressBar, Field, AppButton
src/constants/colors.ts      Figma ranglari
```

## Kirish

Demo: **admin@afisha.uz / admin123**. Token xotirada (`src/api.ts`) saqlanadi va har bir so'rovga
`Authorization: Bearer` sarlavhasi bilan qo'shiladi. Ilova qayta ishga tushirilsa, qaytadan kirish kerak bo'ladi.
