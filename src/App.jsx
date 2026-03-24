import { Route, Routes } from 'react-router-dom'
import './App.css'
import MenuPage from './pages/MenuPage'



function App() {

  return (
    <>
      
      <Routes>
        <Route path='/' element={<MenuPage/>}/>
      </Routes>

    </>
  )
}

export default App
