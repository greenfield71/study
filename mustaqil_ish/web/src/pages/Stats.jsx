import { useEffect, useState } from 'react'
import { api } from '../api'
import StatCard from '../components/StatCard'
import ProgressBar from '../components/ProgressBar'

function Stats() {
   const [stats, setStats] = useState(null)
   const [error, setError] = useState('')

   useEffect(() => {
      api.getStats()
         .then(data => setStats(data))
         .catch(err => setError(err.message))
   }, [])

   if (error) return <p className="error">{error}</p>
   if (!stats) return <p className="muted">Yuklanmoqda...</p>

   return (
      <>
         <h1 className="page-title">Statistika</h1>
         <p className="muted">Barcha tadbirlar bo'yicha umumiy ko'rsatkichlar</p>

         <div className="stat-grid">
            <StatCard label="Jami tadbirlar" value={stats.totalEvents} hint="Hozirgi faol tadbirlar" />
            <StatCard label="Ro'yxatdan o'tganlar" value={stats.totalRegistrations} hint={`O'rtacha to'lish: ${stats.occupancyPercent}%`} />
            <StatCard label="To'lgan tadbirlar" value={stats.fullEvents} hint="Ro'yxat yopilgan" danger />
            <StatCard label="Eng mashhur" value={stats.mostPopular?.title || '—'}
               hint={stats.mostPopular ? `${stats.mostPopular.registeredCount} ishtirokchi` : ''} />
         </div>

         <div className="card occupancy">
            <h3>Tadbirlar bo'yicha band joylar</h3>
            {stats.events.map(e => (
               <div className="occ-row" key={e.id}>
                  <span className="occ-name">{e.title}</span>
                  <ProgressBar value={e.registeredCount} max={e.capacity} height={10} />
                  <span className={e.isFull ? 'occ-value danger' : 'occ-value'}>
                     {e.registeredCount} / {e.capacity} ({Math.round((e.registeredCount * 100) / e.capacity)}%)
                  </span>
               </div>
            ))}
         </div>
      </>
   )
}

export default Stats
