import jwt from 'jsonwebtoken'

export function auth(req, res, next) {
   const header = req.headers.authorization || ''
   const [type, token] = header.split(' ')

   if (type !== 'Bearer' || !token) {
      return res.status(401).json({ error: 'Avval tizimga kiring' })
   }

   try {
      req.user = jwt.verify(token, process.env.JWT_SECRET)
      next()
   } catch {
      return res.status(401).json({ error: "Token yaroqsiz yoki muddati o'tgan" })
   }
}
