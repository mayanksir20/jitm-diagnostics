import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import Tests from "./pages/Tests";
import { useState } from "react";
import Cart from './pages/Cart';
import { CartProvider } from './context/CartContext'; // <-- Ye import karein

function App() {
  const [isAdmin, setIsAdmin] = useState(false);

  return (
    // Sabse important: CartProvider sabse bahar rahega
    <CartProvider>
      <Router>
        <Navbar isAdmin={isAdmin} setIsAdmin={setIsAdmin} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Auth />} />
          <Route path="/tests" element={<Tests />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;