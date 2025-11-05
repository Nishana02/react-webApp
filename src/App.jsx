import { Route, Routes } from 'react-router-dom'
import About from './About'
import './App.css'
import Contact from './Contact'
import Features from './Features'
import Home from './Home'
import Header from './Header'
import './raectApp.css'



function App() {
  

  return (
    <>
    <Header/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/features" element={<Features/>}/>
        <Route path="/contact" element={<Contact/>}/>
      </Routes>
    </>
  )
}

export default App
