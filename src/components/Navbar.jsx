import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from '../assets/food/logo.png';
import { IoCartOutline, IoMenuOutline, IoCloseOutline } from 'react-icons/io5';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';

import { IoPersonOutline } from 'react-icons/io5';

const NavMenu = [
  { id: 1, title: 'Home', path: '/', delay: 0.1 },
  { id: 2, title: 'About', path: '/about', delay: 0.2 },
  { id: 3, title: 'Menu', path: '/menu', delay: 0.3 },
  { id: 4, title: 'Chefs', path: '/chefs', delay: 0.4 },
  { id: 5, title: 'Delivery', path: '/delivery', delay: 0.5 },
  { id: 6, title: 'Contact', path: '/contact', delay: 0.6 },
];

const SlideDown = (delay) => ({
  initial: { y: '-100%', opacity: 0 },
  animate: { y: 0, opacity: 1, transition: { duration: 0.6, delay } },
});

const Navbar = () => {
  const { totalItems } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-50 bg-white2 shadow-sm">
      <div className="container flex justify-between items-center py-3 font-league">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.5 }}>
          <Link to="/"><img src={Logo} alt="Logo" className="w-28 md:w-36" /></Link>
        </motion.div>

        <div className="hidden md:block">
          <ul className="flex gap-6">
            {NavMenu.map((menu) => (
              <motion.li variants={SlideDown(menu.delay)} initial="initial" animate="animate" key={menu.id}>
                <Link
                  to={menu.path}
                  className={`inline-block px-2 py-2 text-2xl hover:text-darkGreen transition-colors duration-200 ${location.pathname === menu.path ? 'text-darkGreen border-b-2 border-darkGreen' : ''}`}
                >
                  {menu.title}
                </Link>
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-3">
          <motion.div variants={SlideDown(1)} initial="initial" animate="animate">
            <Link to="/cart" className="relative h-[40px] w-[40px] grid place-items-center rounded-full text-white bg-dark hover:bg-darkGreen transition-colors duration-200">
              <IoCartOutline size={24} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-sans font-bold">
                  {totalItems}
                </span>
              )}
            </Link>
          </motion.div>
          <button className="md:hidden text-dark" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <IoCloseOutline size={28} /> : <IoMenuOutline size={28} />}
          </button>
          <Link to="/login">
  <motion.button
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.9 }}
    className="w-10 h-10 bg-darkGreen text-white rounded-full flex items-center justify-center hover:bg-dark transition-colors duration-200"
  >
    <IoPersonOutline size={20} />
  </motion.button>
</Link>
        </div>
        
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white2 border-t border-lightYellow overflow-hidden"
          >
            <ul className="flex flex-col py-4 container">
              {NavMenu.map((menu) => (
                <li key={menu.id}>
                  <Link
                    to={menu.path}
                    onClick={() => setMenuOpen(false)}
                    className={`block px-2 py-3 text-xl font-league hover:text-darkGreen transition-colors ${location.pathname === menu.path ? 'text-darkGreen' : ''}`}
                  >
                    {menu.title}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
