import bcrypt from 'bcryptjs'
import prisma from '../db.js'

// Demo uchun boshlang'ich ma'lumotlar: npm run seed
const events = [
   { title: 'Frontend Meetup', date: '2026-12-05T18:00:00', location: 'IT Park, Toshkent', capacity: 50, registered: 32,
     description: "Frontend dasturchilar uchun oylik uchrashuv: React, zamonaviy CSS va veb tezligi haqida ma'ruzalar." },
   { title: 'Python Workshop', date: '2026-12-08T15:00:00', location: 'Inha universiteti', capacity: 30, registered: 18,
     description: "Python'da avtomatlashtirish bo'yicha amaliy mashg'ulot. Noutbuk olib keling." },
   { title: 'Kiberxavfsizlik CTF', date: '2026-12-10T10:00:00', location: 'TATU, Toshkent', capacity: 40, registered: 40,
     description: 'Jamoaviy CTF musobaqasi: web, crypto, reverse va forensics.' },
   { title: 'Startup Pitch Night', date: '2026-12-12T19:00:00', location: 'Tashkent City', capacity: 120, registered: 75,
     description: "Yosh startaplar investorlar oldida o'z g'oyalarini taqdim etadi." },
   { title: 'UI/UX Design Day', date: '2026-12-15T11:00:00', location: 'Astrum, Toshkent', capacity: 25, registered: 12,
     description: "Figma, dizayn tizimlari va portfolio haqida." },
   { title: 'Mobile Dev Talk', date: '2026-12-18T17:00:00', location: 'IT Park, Toshkent', capacity: 60, registered: 45,
     description: 'React Native va Flutter: qaysi birini tanlash kerak?' },
]

const firstNames = ['Aziz', 'Malika', 'Jasur', 'Dilnoza', 'Sardor', 'Nilufar', 'Bekzod', 'Madina', 'Otabek', 'Shahnoza']
const lastNames = ['Karimov', 'Tursunova', 'Rahimov', 'Aliyeva', 'Yusupov', 'Ergasheva', 'Qodirov', 'Saidova']

async function main() {
   await prisma.registration.deleteMany()
   await prisma.event.deleteMany()
   // ID'lar har safar 1 dan boshlansin
   await prisma.user.deleteMany()
   await prisma.$executeRawUnsafe("DELETE FROM sqlite_sequence WHERE name IN ('Event', 'Registration', 'User')")

   // Demo foydalanuvchi: admin@afisha.uz / admin123
   await prisma.user.create({
      data: { name: 'Admin', email: 'admin@afisha.uz', password: await bcrypt.hash('admin123', 10) },
   })

   for (const { registered, date, ...data } of events) {
      const event = await prisma.event.create({ data: { ...data, date: new Date(date) } })
      const people = Array.from({ length: registered }, (_, i) => {
         const first = firstNames[i % firstNames.length]
         const last = lastNames[Math.floor(i / firstNames.length) % lastNames.length]
         return { eventId: event.id, fullName: `${first} ${last}`, email: `${first.toLowerCase()}.${last.toLowerCase()}${i}@mail.uz` }
      })
      await prisma.registration.createMany({ data: people })
   }
   console.log(`${events.length} ta tadbir va admin@afisha.uz (parol: admin123) yaratildi`)
}

main().finally(() => prisma.$disconnect())
