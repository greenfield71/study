import { z } from 'zod'

export const eventSchema = z.object({
   title: z.string().trim().min(3, "Nomi kamida 3 ta belgi bo'lsin"),
   description: z.string().trim().optional(),
   date: z.coerce.date({ error: "Sana noto'g'ri" }),
   location: z.string().trim().min(2, 'Joy kiritilmagan'),
   capacity: z.coerce.number().int().min(1, "Sig'im kamida 1 bo'lsin"),
})

// PUT uchun: hamma maydon ixtiyoriy, faqat yuborilgani yangilanadi
export const eventUpdateSchema = eventSchema.partial()

export const registrationSchema = z.object({
   eventId: z.coerce.number().int().positive('eventId kiritilmagan'),
   fullName: z.string().trim().min(2, 'Ism kiritilmagan'),
   email: z.email("Email noto'g'ri"),
})

export const registrationUpdateSchema = registrationSchema.omit({ eventId: true }).partial()

export const registerSchema = z.object({
   name: z.string().trim().min(2, 'Ism kiritilmagan'),
   email: z.email("Email noto'g'ri"),
   password: z.string().min(6, "Parol kamida 6 ta belgi bo'lsin"),
})

export const loginSchema = z.object({
   email: z.email("Email noto'g'ri"),
   password: z.string().min(1, 'Parol kiritilmagan'),
})

// req.body ni tekshiradi; xato bo'lsa birinchi xabarni 400 bilan qaytaradi
export function validate(schema) {
   return (req, res, next) => {
      const result = schema.safeParse(req.body)
      if (!result.success) {
         return res.status(400).json({ error: result.error.issues[0].message })
      }
      req.body = result.data
      next()
   }
}
