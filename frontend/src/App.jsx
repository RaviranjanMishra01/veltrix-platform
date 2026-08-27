import { Routes, Route, useLocation } from "react-router-dom";
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm";
import ForgotPassword from "./components/ForgotPassword";
import GuestRoute from "./components/GuestRoute";
import Home from "./pages/Home";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import ProductDetail from "./pages/ProductDetail";
import Checkout from "./pages/Checkout";
import Footer from "./components/Footer";

function App() {
  const location = useLocation();
  const isAuthModalRoute = ["/login", "/register", "/forgot-password"].includes(location.pathname);

  return (
    <div className="app-layout">
      <Header />
      <div className="main-content">
        <Routes location={isAuthModalRoute ? { ...location, pathname: "/" } : location}>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/product/:productId" element={<ProductDetail />} />
          <Route path="/checkout/:productId" element={<Checkout />} />
        </Routes>

        {/* Modal Overlay Routes for Auth (Protected by GuestRoute) */}
        {location.pathname === "/login" && (
          <GuestRoute>
            <LoginForm />
          </GuestRoute>
        )}
        {location.pathname === "/register" && (
          <GuestRoute>
            <RegisterForm />
          </GuestRoute>
        )}
        {location.pathname === "/forgot-password" && (
          <GuestRoute>
            <ForgotPassword />
          </GuestRoute>
        )}
      </div>
      <Footer />
    </div>
  );
}

export default App;