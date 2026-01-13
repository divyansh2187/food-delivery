
import { Routes , Route} from 'react-router-dom'
import Nav from './components/Nav'
import Home from './pages/home/Home'
import Cart from './pages/Cart/Cart'
import Place from './pages/placeorders/Place'

function App() {


  return (
  <div className='app px-[5vw]'>
    <Nav />
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/cart' element={<Cart/>}/>
      <Route path='/order' element={<Place/>}/>
    </Routes>
  </div>
  )
}

export default App
