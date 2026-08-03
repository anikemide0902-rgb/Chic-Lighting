import { useState } from 'react';
import './App.css'
import { useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import AOS from 'aos';
import NavComponent from './Components/NavComponent';
import FooterComponent from './Components/FooterComponent';
import ProductCatalog from './pages/ProductCatalog';
import AboutPage from './pages/AboutPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import ErrorPage from './pages/ErrorPage';
import Offers from './pages/Offers'
import "aos/dist/aos.css";
import HomePage from './pages/HomePage';

AOS.init({
  duration: 900,
  easing: "ease-in-out",
  once: true,
  offset: 120,
});

function App() {
  const [count, setCount] = useState(0);
  const [cartCount, setCartCount] = useState(0);

  return (
    <>
    <NavComponent cartCount={cartCount} />

    <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/catalog" element={<ProductCatalog setCartCount={setCartCount}/>} />
        <Route path="/about" element={<AboutPage />} /> 
        <Route path="/gallery" element={<GalleryPage />} /> 
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/*" element={<ErrorPage/>}/>
        <Route path="/offers" element={<Offers/>}/>
    </Routes>

    <FooterComponent />
      
    </>
  )
}

export default App
