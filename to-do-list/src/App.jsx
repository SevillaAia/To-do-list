import React from 'react'
import Navbar from './components/navbar'
import Cards from './components/cards'
import Sidebar from './components/sidebar'

function App() {
  return (
    <div className='app-body'>
      <Navbar />
        <Sidebar />
        <Cards />

      </div>
  )
}

export default App