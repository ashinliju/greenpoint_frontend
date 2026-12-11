import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <GoogleOAuthProvider clientId="712233779776-flae6ajt2sudboek06qsmqrdrltbrl48.apps.googleusercontent.com">
         <App />
      </GoogleOAuthProvider>;
     
    </BrowserRouter>
  </StrictMode>,
)
