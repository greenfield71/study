import { Link } from 'react-router-dom'
import ProgressBar from './ProgressBar'
import Cover from './Cover'
import { formatDate } from '../format'

function EventCard({ event }) {
   return (
      <Link to={`/events/${event.id}`} className="card event-card">
         <Cover event={event} height={180} />
         <div className="event-info">
            {event.isFull && <span className="badge">Joylar to'ldi</span>}
            <h3>{event.title}</h3>
            <p className="muted">{formatDate(event.date)}</p>
            <p className="muted">{event.location}</p>
            <p className="seats">{event.registeredCount} / {event.capacity} joy</p>
            <ProgressBar value={event.registeredCount} max={event.capacity} />
         </div>
      </Link>
   )
}

export default EventCard
