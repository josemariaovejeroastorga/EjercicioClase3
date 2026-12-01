import { BrowserRouter } from 'react-router-dom'
import { createRoot } from 'react-dom/client'
import App from './componentes/App/App.jsx'
import { CartProvider } from './componentes/Context/CartContext.jsx'
import { AuthProvider } from './componentes/Context/AuthContext.jsx'
createRoot(document.getElementById('root')).render(
  <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
    <AuthProvider>
    <CartProvider>
    <App />
    </CartProvider >
    </AuthProvider>
  </BrowserRouter>
)