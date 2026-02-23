import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';

// Home page components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HotDessert from './components/HotDessert';
import Banner from './components/Banner';
import PopularRecipe from './components/PopularRecipe';
import Testimonial from './components/Testimonial';
import Footer from './components/Footer';

// Pages
import AboutPage from './pages/AboutPage';
import MenuPage from './pages/MenuPage';
import DeliveryPage from './pages/DeliveryPage';
import ContactPage from './pages/ContactPage';
import CartPage from './pages/CartPage';

const HomePage = () => (
  <div className="overflow-x-hidden bg-white2 text-dark">
    <div className="relative overflow-hidden">
      <Navbar />
      <Hero />
    </div>
    <HotDessert />
    <Banner />
    <PopularRecipe />
    <Testimonial />
    <Footer />
  </div>
);

const App = () => {
  return (
    <CartProvider>
      <BrowserRouter basename="/Food-website"> {/* ← yahan basename add karo */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/delivery" element={<DeliveryPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
};

export default App;