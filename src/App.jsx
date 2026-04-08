
import { Routes,Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import ManageMenu from './pages/ManageMenu'
import SalesReports from './pages/SalesReports'
import Name from './pages/Name'


function App() {
  
  return (
    <>
 <Navbar/>
  

         <Routes>
          <Route path='/home' element={<Home/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/managemenu' element={<ManageMenu/>}/>
          <Route path='/salesreports' element={<SalesReports/>}/>
          <Route path='/name' element={<Name/>}/>
          </Routes>                  
    </>
  )
}

export default App
