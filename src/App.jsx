import { BrowserRouter, Routes, Route } from 'react-router'
import SiteLayout from './components/SiteLayout.jsx'
import HomePage from './pages/HomePage.jsx'
import ShopPage from './pages/ShopPage.jsx'
import AppointmentPage from './pages/AppointmentPage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import SplashPage from './pages/SplashPage.jsx'
import AccountPage from './pages/AccountPage.jsx'
import AdminPage from './pages/AdminPage.jsx'
import ProductPage from './pages/ProductPage.jsx'
import CartPage from './pages/CartPage.jsx'

export default function App() {
  return <BrowserRouter><Routes><Route element={<SiteLayout />}><Route path="/" element={<HomePage />} /><Route path="/shop" element={<ShopPage />} /><Route path="/products/:productId" element={<ProductPage />} /><Route path="/cart" element={<CartPage />} /><Route path="/appointments" element={<AppointmentPage />} /><Route path="/about" element={<AboutPage />} /><Route path="/account" element={<AccountPage />} /><Route path="/admin" element={<AdminPage />} /><Route path="/admin/login" element={<AdminPage loginOnly />} /></Route><Route path="/welcome" element={<SplashPage />} /></Routes></BrowserRouter>
}
