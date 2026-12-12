import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { api } from '../api'
import { useAuth } from '../auth'
import { formatDate } from '../format'
import Cover from '../components/Cover'
import Field from '../components/Field'
import ProgressBar from '../components/ProgressBar'

function EventDetail() {
   const { id } = useParams()
   const navigate = useNavigate()
   const { user } = useAuth()
   const [event, setEvent] = useState(null)
   const [error, setError] = useState('')

   const [fullName, setFullName] = useState('')
   const [email, setEmail] = useState('')
   const [formError, setFormError] = useState('')
   const [success, setSuccess] = useState('')

   function load() {
      api.getEvent(id)
         .then(data => setEvent(data))
         .catch(err => setError(err.message))
   }

   useEffect(load, [id])

   async function register(e) {
      e.preventDefault()
      setFormError('')
      setSuccess('')
      try {
         await api.register({ eventId: Number(id), fullName, email })
         setSuccess("Ro'yxatdan muvaffaqiyatli o'tdingiz!")
         setFullName('')
         setEmail('')
         load()
      } catch (err) {
         // masalan: "Joylar to'lgan, ro'yxatdan o'tish yopilgan"
         setFormError(err.message)
         load()
      }
   }

   async function removeRegistration(regId) {
      if (!confirm("Ishtirokchini o'chirasizmi?")) return
      await api.deleteRegistration(regId)
      load()
   }

   async function removeEvent() {
      if (!confirm("Tadbirni o'chirasizmi? Barcha ishtirokchilar ham o'chadi.")) return
      await api.deleteEvent(id)
      navigate('/')
   }

   if (error) return <p className="error">{error}</p>
   if (!event) return <p className="muted">Yuklanmoqda...</p>

   return (
      <>
         <Link to="/" className="back">← Orqaga</Link>
         <Cover event={event} height={300} />

         <div className="detail">
            <div className="detail-info">
               {event.isFull && <span className="badge">Joylar to'ldi</span>}
               <h1 className="page-title">{event.title}</h1>
               <p className="muted">{formatDate(event.date)} · {event.location}</p>
               <h3>Tadbir haqida</h3>
               <p className="description">{event.description || "Tavsif qo'shilmagan"}</p>
               {user && (
                  <div className="actions">
                     <Link to={`/events/${id}/edit`} className="btn">Tahrirlash</Link>
                     <button className="btn btn-danger" onClick={removeEvent}>O'chirish</button>
                  </div>
               )}
            </div>

            <form className="card register-box" onSubmit={register}>
               <h3>Ro'yxatdan o'tish</h3>
               <p className="seats">
                  {event.registeredCount} / {event.capacity} joy band ·{' '}
                  {event.isFull ? 'joy qolmadi' : `${event.seatsLeft} joy qoldi`}
               </p>
               <ProgressBar value={event.registeredCount} max={event.capacity} />

               <Field label="Ism" placeholder="Ismingiz" value={fullName}
                  onChange={e => setFullName(e.target.value)} disabled={event.isFull} required />
               <Field label="Email" type="email" placeholder="email@misol.uz" value={email}
                  onChange={e => setEmail(e.target.value)} disabled={event.isFull} required />

               <button className="btn btn-primary" disabled={event.isFull}>
                  {event.isFull ? "Ro'yxatdan o'tish yopilgan" : "Ro'yxatdan o'tish"}
               </button>

               {event.isFull && <p className="error">Barcha joylar band bo'lgani uchun ro'yxatdan o'tish yopildi.</p>}
               {formError && <p className="error">{formError}</p>}
               {success && <p className="success">{success}</p>}
            </form>
         </div>

         <h2 className="section-title">Ishtirokchilar ({event.registrations.length})</h2>
         <div className="card table-wrap">
            <table>
               <thead>
                  <tr><th>Ism</th><th>Email</th><th>Ro'yxatdan o'tgan sana</th><th></th></tr>
               </thead>
               <tbody>
                  {event.registrations.map(r => (
                     <tr key={r.id}>
                        <td className="strong">{r.fullName}</td>
                        <td>{r.email}</td>
                        <td>{formatDate(r.createdAt)}</td>
                        <td className="right">
                           {user && (
                              <button className="link-danger" onClick={() => removeRegistration(r.id)}>O'chirish</button>
                           )}
                        </td>
                     </tr>
                  ))}
                  {event.registrations.length === 0 && (
                     <tr><td colSpan={4} className="muted">Hali hech kim yozilmagan</td></tr>
                  )}
               </tbody>
            </table>
         </div>
      </>
   )
}

export default EventDetail
