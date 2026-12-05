import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import prisma from '../db.js'
import HttpError from '../utils/HttpError.js'

function publicUser(user) {
   const { password, ...rest } = user
   return rest
}

function createToken(user) {
   return jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '7d',
   })
}

export async function register({ name, email, password }) {
   const exists = await prisma.user.findUnique({ where: { email } })
   if (exists) throw new HttpError(409, "Bu email bilan allaqachon ro'yxatdan o'tilgan")

   const hash = await bcrypt.hash(password, 10)
   const user = await prisma.user.create({ data: { name, email, password: hash } })

   return { user: publicUser(user), token: createToken(user) }
}

export async function login({ email, password }) {
   const user = await prisma.user.findUnique({ where: { email } })

   if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new HttpError(401, "Email yoki parol noto'g'ri")
   }

   return { user: publicUser(user), token: createToken(user) }
}

export async function me(userId) {
   const user = await prisma.user.findUnique({ where: { id: userId } })
   if (!user) throw new HttpError(404, 'Foydalanuvchi topilmadi')
   return publicUser(user)
}
