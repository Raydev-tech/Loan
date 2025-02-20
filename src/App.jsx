import { BrowserRouter,Routes,Route } from 'react-router-dom'
import './App.css'
import Navbar from './Components/Navbar'
import HomePage from './Pages/HomePage'
import Features from './Pages/Features'
import Calculator from './Pages/Calculator'
import Services from './Pages/Services'
import Footer from './Components/Footer'

function App() {

  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='features' element={<Features />} />
          <Route path='calculator' element={<Calculator />} />
          <Route path='services' element={<Services />} />
        </Routes>
      </BrowserRouter>
        <Footer />
    </>
  )
}

export default App
