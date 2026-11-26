import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import Events from './pages/Events'
import EventDetail from './pages/EventDetail'
import EventForm from './pages/EventForm'
import Stats from './pages/Stats'

function App() {
   return (
      <BrowserRouter>
         <Header />
         <main className="container">
            <Routes>
               <Route index element={<Events />} />
               <Route path="/events/new" element={<EventForm />} />
               <Route path="/events/:id" element={<EventDetail />} />
               <Route path="/events/:id/edit" element={<EventForm />} />
               <Route path="/stats" element={<Stats />} />
               <Route path="*" element={<h1 className="page-title">404 — sahifa topilmadi</h1>} />
            </Routes>
         </main>
      </BrowserRouter>
   )
}

export default App
