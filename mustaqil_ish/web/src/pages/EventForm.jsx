import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { api } from '../api'
import { toInputDate } from '../format'
import Field from '../components/Field'

const empty = { title: '', description: '', date: '', location: '', capacity: '' }

// Bitta forma ikki vazifada: /events/new (qo'shish) va /events/:id/edit (tahrirlash)
function EventForm() {
   const { id } = useParams()
   const isEdit = Boolean(id)
   const navigate = useNavigate()
   const [form, setForm] = useState(empty)
   const [error, setError] = useState('')
   const [saving, setSaving] = useState(false)

   useEffect(() => {
      if (!isEdit) return
      api.getEvent(id)
         .then(e => setForm({
            title: e.title,
            description: e.description || '',
            date: toInputDate(e.date),
            location: e.location,
            capacity: e.capacity,
         }))
         .catch(err => setError(err.message))
   }, [id, isEdit])

   function change(e) {
      setForm({ ...form, [e.target.name]: e.target.value })
   }

   async function submit(e) {
      e.preventDefault()
      setError('')
      setSaving(true)
      try {
         const body = { ...form, capacity: Number(form.capacity) }
         const saved = isEdit ? await api.updateEvent(id, body) : await api.createEvent(body)
         navigate(`/events/${saved.id}`)
      } catch (err) {
         setError(err.message)
      } finally {
         setSaving(false)
      }
   }

   return (
      <>
         <Link to={isEdit ? `/events/${id}` : '/'} className="back">← Orqaga</Link>
         <h1 className="page-title">{isEdit ? 'Tadbirni tahrirlash' : "Yangi tadbir qo'shish"}</h1>
         <p className="muted">Sig'im to'lganda ro'yxatdan o'tish avtomatik yopiladi.</p>

         <form className="card form-card" onSubmit={submit}>
            <Field label="Tadbir nomi" name="title" placeholder="Masalan: Frontend Meetup"
               value={form.title} onChange={change} required />
            <Field label="Tavsif" name="description" textarea placeholder="Tadbir haqida qisqacha yozing..."
               value={form.description} onChange={change} />
            <div className="row">
               <Field label="Sana va vaqt" name="date" type="datetime-local"
                  value={form.date} onChange={change} required />
               <Field label="Sig'im (joylar soni)" name="capacity" type="number" min="1" placeholder="50"
                  value={form.capacity} onChange={change} required />
            </div>
            <Field label="Joy" name="location" placeholder="Masalan: IT Park, Toshkent"
               value={form.location} onChange={change} required />

            {error && <p className="error">{error}</p>}

            <div className="actions end">
               <Link to={isEdit ? `/events/${id}` : '/'} className="btn">Bekor qilish</Link>
               <button className="btn btn-primary" disabled={saving}>{saving ? 'Saqlanmoqda...' : 'Saqlash'}</button>
            </div>
         </form>
      </>
   )
}

export default EventForm
