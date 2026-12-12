import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../auth'

// Kirmagan foydalanuvchini Kirish sahifasiga yuboradi.
// Kirgandan keyin qaytib kelishi uchun qayerdan kelganini eslab qolamiz.
function RequireAuth({ children }) {
   const { user } = useAuth()
   const location = useLocation()

   if (!user) return <Navigate to="/login" state={{ from: location.pathname }} replace />
   return children
}

export default RequireAuth
