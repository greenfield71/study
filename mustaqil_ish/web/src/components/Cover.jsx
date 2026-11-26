// Tadbirda rasm maydoni yo'q, shuning uchun id bo'yicha rangli muqova chiziladi
const gradients = [
   ['#3B5BDB', '#748FFC'],
   ['#0B7285', '#3BC9DB'],
   ['#5F3DC4', '#9775FA'],
   ['#C2255C', '#F06595'],
   ['#2B8A3E', '#69DB7C'],
   ['#E8590C', '#FFA94D'],
]

function Cover({ event, height }) {
   const [from, to] = gradients[event.id % gradients.length]
   return (
      <div className="cover" style={{ height, background: `linear-gradient(135deg, ${from}, ${to})` }}>
         <span>{event.title.slice(0, 1).toUpperCase()}</span>
      </div>
   )
}

export default Cover
