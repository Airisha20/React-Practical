import { BrowserRouter, Router, Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Contact from './Pages/Contact'
import filehandling from './Components/filehandling'

function App() {
  return(
    <BrowserRouter>
        <Routes>
          <Route path = "/" element = {<Home />} ></Route>
          <Route path = "/about" element = {<About />} ></Route>
          <Route path = "/contact" element = {<Contact />} ></Route>
        </Routes>
    </BrowserRouter>
  )
}
export default App