import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import routes from './routes/index.js'

dotenv.config()

if (!process.env.JWT_SECRET) {
   console.error(".env faylida JWT_SECRET yo'q. .env.example'dan nusxa olib to'ldiring.")
   process.exit(1)
}

const app = express()

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
   res.json({ message: 'Afisha API ishlamoqda' })
})

app.use('/api', routes)

// Topilmagan manzil
app.use((req, res) => {
   res.status(404).json({ error: 'Bunday manzil yo\'q' })
})

// Xatolarni ushlovchi middleware (4 ta parametr bo'lishi shart)
app.use((err, req, res, next) => {
   const status = err.status || 500
   if (status === 500) console.error(err)
   res.status(status).json({ error: status === 500 ? 'Serverda xatolik' : err.message })
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
   console.log('Server ishlamoqda... http://localhost:' + PORT)
})
