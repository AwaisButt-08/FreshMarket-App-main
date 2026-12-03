import { BrowserRouter,Routes,Route } from 'react-router-dom'
import HomePage from './Pages/HomePage.jsx'
import './App.css'
import LoginPage from './Pages/LoginPage.jsx'
import RegisterPage from './Pages/RegisterPage.jsx'
import VerifyOtpPage from './Pages/VerifyOtpPage.jsx'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import OpenShopPage from './Pages/Layout/OpenshopPage.jsx'
import StoreSettings from './Pages/Layout/StoreSettings.jsx'
import VendorHome from './Pages/Layout/VendorHome.jsx'
import VendorProductsPage from './Pages/Layout/VendorProductsPage.jsx'
import VendorDashboard from './Pages/Layout/VendorDashboard.jsx'
import VendorEditPage from './Pages/Layout/VendorEditPage.jsx'
import ProductDetail from './Components/Product/ProductDetails.jsx'
import Shop from './Pages/Customer/Shop.jsx'

function App() {

  return (
    <BrowserRouter>
      <ToastContainer />
     <Routes>
      <Route  path="/" element={<HomePage/>} />
      <Route  path="/login" element={<LoginPage/>} />
      <Route  path="/register" element={<RegisterPage/>} />
      <Route  path="/verifyOtp" element={<VerifyOtpPage/>} />
      <Route  path="/openShop" element={<OpenShopPage/>} />
      <Route  path="/storesettings" element={<StoreSettings/>} />
      <Route  path="/vendor" element={<VendorHome/>} />
      <Route  path="/VProducts" element={<VendorProductsPage/>} />
      <Route  path="/Vdashboard" element={<VendorDashboard/>} />
      <Route  path="/vendor/products" element={<VendorProductsPage/>} />
      <Route  path="/edit-product/:id" element={<VendorEditPage/>} />
      <Route  path="/shop/:productId" element={<ProductDetail/>} />
      <Route  path="/shop" element={<Shop/>} />
      

     </Routes>
    </BrowserRouter>
  )
}

export default App
