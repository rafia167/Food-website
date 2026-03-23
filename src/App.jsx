import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';

// Home page components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HotDessert from './components/HotDessert';
import Banner from './components/Banner';
import PopularRecipe from './components/PopularRecipe';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonial from './components/Testimonial';
import BookTable from './components/BookTable';
import Footer from './components/Footer';
import GalleryPreview from './components/GalleryPreview';

// Pages
import AboutPage from './pages/AboutPage';
import MenuPage from './pages/MenuPage';
import DeliveryPage from './pages/DeliveryPage';
import ContactPage from './pages/ContactPage';
import CartPage from './pages/CartPage';
import ChefsPage from './pages/ChefsPage';
import ChefDetailPage from './pages/ChefDetailPage';
import DishDetailPage from './pages/DishDetailPage';
import TestimonialsPage from './pages/TestimonialsPage';
import GalleryPage from './pages/GalleryPage';
import NotFoundPage from './pages/NotFoundPage';
import LoginPage from './pages/LoginPage';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const HomePage = () => (
  <div className="overflow-x-hidden bg-white2 text-dark">
    <div className="relative overflow-hidden">
      <Navbar />
      <Hero />
    </div>
    <HotDessert />
    <WhyChooseUs />
    <Banner />
    <PopularRecipe />
    <Testimonial />
    <GalleryPreview />
    <BookTable />
    <Footer />
  </div>
);

const App = () => {
  return (
    <CartProvider>
      <HashRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/delivery" element={<DeliveryPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/chefs" element={<ChefsPage />} />
          <Route path="/chefs/:id" element={<ChefDetailPage />} />
          <Route path="/dish/:id" element={<DishDetailPage />} />
          <Route path="/testimonials" element={<TestimonialsPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="*" element={<NotFoundPage />} />

        </Routes>
      </HashRouter>
    </CartProvider>
  );
};

export default App;