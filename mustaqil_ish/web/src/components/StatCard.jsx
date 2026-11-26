// Figma'dagi "StatCard" componenti
function StatCard({ label, value, hint, danger }) {
   return (
      <div className="card stat-card">
         <span className="muted">{label}</span>
         <strong
            className={danger ? 'stat-value danger' : 'stat-value'}
            style={String(value).length > 6 ? { fontSize: 22 } : undefined}
         >
            {value}
         </strong>
         <small>{hint}</small>
      </div>
   )
}

export default StatCard
