import React from "react";
import { Link } from "react-router-dom";
import Logo from "../assets/food/logo.png";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from "react-icons/fa";

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="bg-lightYellow rounded-t-3xl"
    >
      <div className="container py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-3 lg:max-w-[300px]">
            <img src={Logo} alt="Logo" className="w-24" />
            <p>We provide fresh, delicious, and high-quality food made with love. Our mission is to deliver the best taste and experience to our customers every day.</p>
            <a href="mailto:contact@food.com" className="inline-block mt-6 text-sm hover:text-darkGreen transition-colors">contact@food.com</a>
          </div>

          <div className="col-span-2 grid grid-cols-2 md:grid-cols-3 gap-6">
            <div>
              <h1 className="text-xl font-semibold">Quick Links</h1>
              <ul className="space-y-3 mt-6">
                <li><Link to="/" className="footer-link">Home</Link></li>
                <li><Link to="/about" className="footer-link">About Us</Link></li>
                <li><Link to="/menu" className="footer-link">Menu</Link></li>
                <li><Link to="/chefs" className="footer-link">Chefs</Link></li>
                <li><Link to="/gallery" className="footer-link">Gallery</Link></li>
                <li><Link to="/delivery" className="footer-link">Delivery</Link></li>
                <li><Link to="/contact" className="footer-link">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h1 className="text-xl font-semibold">Contact Info</h1>
              <ul className="space-y-3 mt-6">
                <li className="footer-link flex items-center gap-2"><FaMapMarkerAlt className="text-darkGreen" />Lahore, Pakistan</li>
                <li className="footer-link flex items-center gap-2"><FaPhoneAlt className="text-darkGreen" />+92 300 1234567</li>
                <li className="footer-link flex items-center gap-2"><FaEnvelope className="text-darkGreen" />contact@food.com</li>
                <li className="footer-link flex items-center gap-2"><FaClock className="text-darkGreen" />Mon - Sun: 8AM - 10PM</li>
              </ul>
            </div>

            <div>
              <h1 className="text-xl font-semibold">Our Services</h1>
              <ul className="space-y-3 mt-6">
                <li className="footer-link">Online Ordering</li>
                <li className="footer-link">Fast Delivery</li>
                <li className="footer-link">Fresh Breakfast</li>
                <li className="footer-link">Hot Desserts</li>
                <li className="footer-link">Quality Food</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-dark/20 mt-10 pt-6 text-center text-sm text-dark/60">
          <p>&copy; {new Date().getFullYear()} YummyFood. All rights reserved.</p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
