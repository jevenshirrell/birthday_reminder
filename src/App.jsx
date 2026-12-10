import { useState } from 'react'
import data from './data'
import List from './components/List'
import Clock from './components/Clock'
import RestAPIFetch from './components/RestAPIFetch'

function App() {
  const [people, setPeople] = useState(data)

  return (
    <>
      <div>
        <Clock></Clock>
      </div>
      <div>
        <RestAPIFetch></RestAPIFetch>
      </div>
      <main className="container">
        <h3>{people.length} birthdays today</h3>
        <List people={people}></List>
        {people.length > 0 ? (
          <button onClick={() => setPeople([])}>Clear all</button>
        ) : (
          <button onClick={() => setPeople(data)}>Refresh</button>
        )}
      </main>
    </>
  )
}

export default App
