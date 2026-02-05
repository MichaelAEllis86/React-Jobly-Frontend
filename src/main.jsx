import { StrictMode } from 'react'
import React from 'react'
import ReactDOM from 'react-dom/client'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import joblyTheme from './theme.jsx'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={joblyTheme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </StrictMode>,
)
