import { useEffect, useState } from 'react'
import { api } from '../api'
import EventCard from '../components/EventCard'

function Events() {
   const [events, setEvents] = useState([])
   const [loading, setLoading] = useState(true)
   const [error, setError] = useState('')

   useEffect(() => {
      api.getEvents()
         .then(data => setEvents(data))
         .catch(err => setError(err.message))
         .finally(() => setLoading(false))
   }, [])

   return (
      <>
         <h1 className="page-title">Yaqinlashib kelayotgan tadbirlar</h1>
         {loading && <p className="muted">Yuklanmoqda...</p>}
         {error && <p className="error">{error}</p>}
         {!loading && !error && events.length === 0 && <p className="muted">Hozircha tadbirlar yo'q</p>}
         <div className="grid">
            {events.map(event => <EventCard key={event.id} event={event} />)}
         </div>
      </>
   )
}

export default Events
