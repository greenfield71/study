import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './auth'
import Header from './components/Header'
import RequireAuth from './components/RequireAuth'
import Events from './pages/Events'
import EventDetail from './pages/EventDetail'
import EventForm from './pages/EventForm'
import Stats from './pages/Stats'
import Login from './pages/Login'

function App() {
   return (
      <AuthProvider>
         <BrowserRouter>
            <Header />
            <main className="container">
               <Routes>
                  <Route index element={<Events />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/events/new" element={<RequireAuth><EventForm /></RequireAuth>} />
                  <Route path="/events/:id" element={<EventDetail />} />
                  <Route path="/events/:id/edit" element={<RequireAuth><EventForm /></RequireAuth>} />
                  <Route path="/stats" element={<Stats />} />
                  <Route path="*" element={<h1 className="page-title">404 — sahifa topilmadi</h1>} />
               </Routes>
            </main>
         </BrowserRouter>
      </AuthProvider>
   )
}

export default App
