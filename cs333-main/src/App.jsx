import { useEffect, useState } from 'react'
import Todos from './components/Todos/Todos'

function App() {
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem('darkMode') === 'true'
  )
// sets dark mode or light mode
  useEffect(() => {
    document.body.classList.toggle('dark', darkMode)
    localStorage.setItem('darkMode', darkMode)
    console.log('Theme changed to', darkMode ? 'dark' : 'light')
  }, [darkMode])

  return (
    <div className='app'> {/* className important */}
      <section className='todos'> {/* className important */}
        <header className='app-header'>
          <div>
            <h1>EstressLess</h1>
            <p>Manage school assignments with less stress</p>
          </div>
          <button
            type='button'
            className='theme-toggle'
            onClick={() => setDarkMode((prev) => !prev)}
          >
            {darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </header>
        <Todos />
      </section>
    </div>
  )
}

export default App
