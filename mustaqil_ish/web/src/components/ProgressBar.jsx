// Necha joy band ekanini chiziq bilan ko'rsatadi. To'lsa qizil bo'ladi.
function ProgressBar({ value, max, height = 6 }) {
   const percent = max ? Math.min((value * 100) / max, 100) : 0
   const full = value >= max
   return (
      <div className="progress" style={{ height }}>
         <div className={full ? 'progress-fill full' : 'progress-fill'} style={{ width: percent + '%' }} />
      </div>
   )
}

export default ProgressBar
