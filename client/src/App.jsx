import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import ProductsPage from './pages/ProductsPage'
import SearchPage from './pages/SearchPage'
import LoginPage from './pages/LoginPage'
import ItineraryResultPage from './pages/ItineraryResultPage'
import SavedTripsPage from './pages/SavedTripsPage'
import CheckoutSuccessPage from './pages/CheckoutSuccessPage'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/itinerary/:id" element={<ItineraryResultPage />} />
        <Route path="/saved" element={<SavedTripsPage />} />
        <Route path="/checkout/success" element={<CheckoutSuccessPage />} />
      </Routes>
    </Layout>
  )
}

export default App
