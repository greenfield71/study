import { Link, NavLink } from 'react-router-dom'

function Header() {
   return (
      <header className="header">
         <Link to="/" className="logo">Afisha</Link>
         <nav className="nav">
            <NavLink to="/" end>Tadbirlar</NavLink>
            <NavLink to="/stats">Statistika</NavLink>
            <Link to="/events/new" className="btn btn-primary">+ Tadbir qo'shish</Link>
         </nav>
      </header>
   )
}

export default Header
