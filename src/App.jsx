import { useEffect, useState } from 'react';
import './App.css'
import { Route, Routes } from "react-router-dom";
import AOS from 'aos';
import NavComponent from './components/NavComponent';
import FooterComponent from './components/FooterComponent';
import ProductCatalog from './pages/ProductCatalog';
import AboutPage from './pages/AboutPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import ErrorPage from './pages/ErrorPage';
import Offers from './pages/Offers'
import HomePage from './pages/HomePage';
import ChatBot from "./components/ChatBot";

AOS.init({
  duration: 900,
  easing: "ease-in-out",
  once: true,
  offset: 120,
});

function App() {
  const [cartItems, setCartItems] = useState(() => {
    if (typeof window === 'undefined') return [];

    try {
      return JSON.parse(localStorage.getItem('cartItems')) || [];
    } catch {
      return [];
    }
  });

  const addToCart = (product) => {
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.id === product.id);
      const updatedItems = existingItem
        ? prev.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
          )
        : [...prev, { ...product, quantity: 1 }];

      localStorage.setItem('cartItems', JSON.stringify(updatedItems));
      return updatedItems;
    });
  };

  const updateCartItem = (id, delta) => {
    setCartItems((prev) => {
      const updatedItems = prev
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
        )
        .filter((item) => item.quantity > 0);

      localStorage.setItem('cartItems', JSON.stringify(updatedItems));
      return updatedItems;
    });
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => {
      const updatedItems = prev.filter((item) => item.id !== id);
      localStorage.setItem('cartItems', JSON.stringify(updatedItems));
      return updatedItems;
    });
  };

  const clearCart = () => {
    localStorage.removeItem('cartItems');
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <>
      <NavComponent
        cartCount={cartCount}
        cartItems={cartItems}
        onUpdateCartItem={updateCartItem}
        onRemoveFromCart={removeFromCart}
        onClearCart={clearCart}
      />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/catalog" element={<ProductCatalog onAddToCart={addToCart} />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/*" element={<ErrorPage />} />
        <Route path="/offers" element={<Offers />} />
      </Routes>

      <ChatBot />
      <FooterComponent />
    </>
  )
}

export default App
