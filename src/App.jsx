import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Routes, Route, BrowserRouter } from 'react-router-dom'
import Navbar from './componenets/Navbar'
import Home from './componenets/Home'
import AllPastes from './componenets/AllPastes'
import SpecificPaste from './componenets/SpecificPaste'

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
    <Navbar/>  {/*it's component which will appear in every page */}
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/pastes' element={<AllPastes/>}/>
        <Route path='/pastes/:id' element={<SpecificPaste/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
