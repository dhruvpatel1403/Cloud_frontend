import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ConfirmOTP from "./pages/ConfirmOTP";
import LandingPage from "./pages/LandingPage";
import ProtectedAdminRoute from "./components/ProtectedAdminRoute"
import UserDashboard from "./pages/UserDashboard";
import CartPage from "./pages/CartPage";
import OrdersPage from "./pages/OrderPage";
import AdminOrders from "./pages/AdminOrders";
import ProductsPage from "./pages/ProductsPage";
import AdminDashboard from "./pages/AdminDashboard";
import Profile from "./pages/UserProfile";
import AdminProfile from "./pages/AdminProfile";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/confirm" element={<ConfirmOTP />} />
        <Route path="/" element={<LandingPage></LandingPage>}/>
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/adminOrders" element={<AdminOrders />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/userProfile" element={<Profile />} />
        <Route path="admin/profile" element={<AdminProfile />} />
<Route
  path="/products"
  element={
    <ProtectedAdminRoute>
      <ProductsPage />
    </ProtectedAdminRoute>
  }
/>      </Routes>
    </BrowserRouter>
  );
}
