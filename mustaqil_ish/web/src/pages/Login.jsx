import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth'
import Field from '../components/Field'

// Bitta sahifa ikki vazifada: kirish va ro'yxatdan o'tish
function Login() {
   const { login, signup } = useAuth()
   const navigate = useNavigate()
   const location = useLocation()

   const [isSignup, setIsSignup] = useState(false)
   const [name, setName] = useState('')
   const [email, setEmail] = useState('')
   const [password, setPassword] = useState('')
   const [error, setError] = useState('')
   const [loading, setLoading] = useState(false)

   async function submit(e) {
      e.preventDefault()
      setError('')
      setLoading(true)
      try {
         if (isSignup) await signup(name, email, password)
         else await login(email, password)
         // Qaysi sahifadan yuborilgan bo'lsa, o'sha yerga qaytaramiz
         navigate(location.state?.from || '/', { replace: true })
      } catch (err) {
         setError(err.message)
      } finally {
         setLoading(false)
      }
   }

   return (
      <div className="login-page">
         <form className="card login-card" onSubmit={submit}>
            <span className="logo">Afisha</span>
            <div>
               <h1 className="login-title">{isSignup ? "Ro'yxatdan o'tish" : 'Tizimga kirish'}</h1>
               <p className="muted">Tadbirlarni boshqarish uchun hisobingizga kiring</p>
            </div>

            {isSignup && (
               <Field label="Ism" placeholder="Ismingiz" value={name}
                  onChange={e => setName(e.target.value)} required />
            )}
            <Field label="Email" type="email" placeholder="email@misol.uz" value={email}
               onChange={e => setEmail(e.target.value)} required />
            <Field label="Parol" type="password" placeholder="••••••••" value={password}
               onChange={e => setPassword(e.target.value)} required />

            {error && <p className="error">{error}</p>}

            <button className="btn btn-primary" disabled={loading}>
               {loading ? 'Kutilmoqda...' : isSignup ? "Ro'yxatdan o'tish" : 'Kirish'}
            </button>

            <p className="muted center">
               {isSignup ? 'Hisobingiz bormi?' : "Hisobingiz yo'qmi?"}{' '}
               <button type="button" className="link" onClick={() => { setIsSignup(!isSignup); setError('') }}>
                  {isSignup ? 'Kirish' : "Ro'yxatdan o'ting"}
               </button>
            </p>
         </form>
      </div>
   )
}

export default Login
