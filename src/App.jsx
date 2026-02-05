import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Box from '@mui/material/Box'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './authContext'
import RouteList from './Routes' 
import './App.css'
import NavBar from './NavBar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
    <AuthProvider>
    <NavBar />
    {/* // body spacing for fixed navbar */}
    <Box sx={{ mt: 8 }}></Box>
    <RouteList />
    </AuthProvider>
    </BrowserRouter>
  )
}

export default App
