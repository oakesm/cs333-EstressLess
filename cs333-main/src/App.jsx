
import Todos from './components/Todos/Todos'

/**
 * The main component of the application.
 * Renders the Todos component inside a div with the class name 'app'.
 *
 * @returns {JSX.Element} The rendered component.
 */
function App() {
  return (
    <div className='app'> {/* className important */}
      <section className='todos'> {/* className important */}
        <header>
          <h1>EstressLess</h1>
          <p>Manage school assignments with less stress</p>
        </header>
        <Todos />
      </section>
    </div>
  )
}

export default App
