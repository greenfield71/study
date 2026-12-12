import { createContext, useContext, useState } from 'react'
import { api } from './api'

// Kim kirgani butun ilovaga kerak (Header, tugmalar, himoyalangan sahifalar),
// shuning uchun uni Context orqali hamma komponentga beramiz.
const AuthContext = createContext(null)

function readUser() {
   const saved = localStorage.getItem('user')
   return saved ? JSON.parse(saved) : null
}

export function AuthProvider({ children }) {
   // Sahifa yangilansa ham kirish saqlanib qolishi uchun localStorage'dan o'qiymiz
   const [user, setUser] = useState(readUser)

   function save(data) {
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))
      setUser(data.user)
   }

   async function login(email, password) {
      save(await api.login({ email, password }))
   }

   async function signup(name, email, password) {
      save(await api.signup({ name, email, password }))
   }

   function logout() {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      setUser(null)
   }

   return (
      <AuthContext.Provider value={{ user, login, signup, logout }}>
         {children}
      </AuthContext.Provider>
   )
}

export function useAuth() {
   return useContext(AuthContext)
}
