const months = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];

// "2026-12-05T13:00:00.000Z" -> "5-dekabr, 18:00"
export function formatDate(value: string) {
  const d = new Date(value);
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${d.getDate()}-${months[d.getMonth()]}, ${hh}:${mm}`;
}
