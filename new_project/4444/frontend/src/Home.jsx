import { useState } from 'react'
import './Home.css'
 
const ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
]
 
function Home() {
  const [text, setText] = useState('')
 
  const press = (key) => {
    if (key === 'BACKSPACE') setText((t) => t.slice(0, -1))
    else if (key === 'CLEAR') setText('')
    else if (key === 'SPACE') setText((t) => t + ' ')
    else setText((t) => t + key)
  }
 
  return (
    <main className="kb-page">
      <div className="kb-card">
        <div className="kb-display">
          <span className="kb-text">{text}</span>
        </div>
 
        <div className="kb-keys">
          {ROWS.map((row, i) => (
            <div className={`kb-row kb-row--${i + 1}`} key={i}>
              {row.map((k) => (
                <button key={k} className="key" onClick={() => press(k)}>
                  {k}
                </button>
              ))}
            </div>
          ))}
 
          <div className="kb-row kb-row--bottom">
            <button className="key key--wide key--action" onClick={() => press('CLEAR')}>
              Tozalash
            </button>
            <button className="key key--space" onClick={() => press('SPACE')}>
              Bo'sh joy
            </button>
            <button className="key key--wide key--action" onClick={() => press('BACKSPACE')}>
              ⌫
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}
 
export default Home
