import React from 'react'
import Home from './Pages/Home'
import About from './Pages/About'
import  { BrowserRouter,  Routes,Route } from 'react-router-dom'
import Skills from './Pages/Skills'
import Education from './Pages/Education'
import Contact from './Pages/Contact'
import AboutPage from './Pages/AboutPage/AboutPage'

const App = () => {
  return (
    < BrowserRouter>
    <Routes>
< Route path='/' element={<Home/>}/>
< Route path='/about' element={<AboutPage/>}/>
< Route path='/skills' element={<Skills/>}/>
< Route path='/education' element={<Education/>}/>
< Route path='/contact' element={<Contact/>}/>

     
    </Routes>
    
    </BrowserRouter>
  )
}

export default App