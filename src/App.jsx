import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router'
import Watch from './exam/Watch'
import Button from './task/Button'



function App() {


  return (
      <BrowserRouter>
      <Routes>
    <Route path='/' element={<Watch />} />
     <Route path='button' element={<Button/>} />
 
      </Routes>
    </BrowserRouter>
  )
}

export default App
