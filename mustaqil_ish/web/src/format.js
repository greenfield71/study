const months = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr']

// "2026-12-05T13:00:00.000Z" -> "5-dekabr, 18:00"
export function formatDate(value) {
   const d = new Date(value)
   const time = d.toTimeString().slice(0, 5)
   return `${d.getDate()}-${months[d.getMonth()]}, ${time}`
}

// <input type="datetime-local"> uchun: "2026-12-05T18:00"
export function toInputDate(value) {
   const d = new Date(value)
   const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000)
   return local.toISOString().slice(0, 16)
}
