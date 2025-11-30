import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import './App.css'
import Greeting from './components/Greeting';
import Notes from './components/Notes';

function App() {
  return (
    <Router>
      <div className='min-h-screen bg-gray-50 text-gray-900 p-6'>
        <nav className='flex gap-4 mb-6 border-b pb-2'>
          <Link to="/">Greeting</Link>
          <Link to="/notes">Notes</Link>
        </nav>
        
        <Routes>
          <Route path='/' element={<Greeting/>} />
          <Route path='/notes' element={<Notes/>} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
