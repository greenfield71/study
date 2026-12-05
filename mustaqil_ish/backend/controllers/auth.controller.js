import * as authService from '../services/auth.service.js'

export async function register(req, res) {
   res.status(201).json(await authService.register(req.body))
}

export async function login(req, res) {
   res.json(await authService.login(req.body))
}

// req.user ni auth middleware'i tokendan olib qo'ygan
export async function me(req, res) {
   res.json(await authService.me(req.user.id))
}
