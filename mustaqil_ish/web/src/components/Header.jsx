import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../auth'

function Header() {
   const { user, logout } = useAuth()

   return (
      <header className="header">
         <Link to="/" className="logo">Afisha</Link>
         <nav className="nav">
            <NavLink to="/" end>Tadbirlar</NavLink>
            <NavLink to="/stats">Statistika</NavLink>
            {user ? (
               <>
                  <Link to="/events/new" className="btn btn-primary">+ Tadbir qo'shish</Link>
                  <span className="user-name">{user.name}</span>
                  <button className="btn" onClick={logout}>Chiqish</button>
               </>
            ) : (
               <Link to="/login" className="btn btn-primary">Kirish</Link>
            )}
         </nav>
      </header>
   )
}

export default Header
