import React from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import chef1 from '../assets/food/chef1.jpg';
import chef2 from '../assets/food/chef2.jpg';
import chef3 from '../assets/food/chef3.jpg';
import Leaf from '../assets/food/leaf.png';
import { SlideUp } from '../components/Hero';
import BookTable from '../components/BookTable';
import { Link } from 'react-router-dom';
import { containerVariant } from '../components/FoodCard';
import { FaLeaf, FaTruck, FaStar, FaClock } from 'react-icons/fa';
import GalleryPreview from '../components/GalleryPreview';

const stats = [
  { icon: <FaStar />, value: '4.9', label: 'Rating' },
  { icon: <FaTruck />, value: '500+', label: 'Deliveries/Day' },
  { icon: <FaLeaf />, value: '100%', label: 'Fresh Ingredients' },
  { icon: <FaClock />, value: '30min', label: 'Avg Delivery Time' },
];

const team = [
  { name: 'Chef Ali Hassan', role: 'Head Chef', img: chef2 },
  { name: 'Chef Sara Khan', role: 'Pastry Chef', img: chef1},
  { name: 'Chef Usman Malik', role: 'Grill Master', img: chef3 },
];

const AboutPage = () => {
  return (
    <div className="overflow-x-hidden bg-white2 text-dark min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden py-20">
        <motion.div
          initial={{ opacity: 0, rotate: 60, x: 200, y: 100 }}
          animate={{ opacity: 1, rotate: 40, x: 0, y: 0 }}
          className="w-[1200px] h-[1200px] rounded-3xl bg-lightYellow absolute top-[-40%] left-[60%] z-0"
        />
       <div className="container relative z-10 text-center">
  <motion.img src={Leaf} alt="" className="w-12 mx-auto mb-4" variants={SlideUp(0.2)} initial="hidden" animate="show" />
  
  {/* Watermark text */}
  <p className="text-dark/10 font-league uppercase text-7xl md:text-9xl select-none pointer-events-none leading-none hidden md:block">
    ABOUT US
  </p>

  <motion.h1
    variants={SlideUp(0.4)}
    initial="hidden"
    animate="show"
    className="text-5xl md:text-8xl font-league font-bold uppercase md:-mt-14 relative z-10"
  >
    About <span className="text-outline text-transparent">Us</span>
  </motion.h1>

  <motion.p
    variants={SlideUp(0.7)}
    initial="hidden"
    animate="show"
    className="mt-6 max-w-2xl mx-auto text-dark/70 text-lg"
  >
    We are a passionate team of food lovers dedicated to bringing authentic flavors to your doorstep. Every dish we prepare tells a story of tradition, love, and quality.
  </motion.p>
</div>
      </section>

      {/* Stats */}
      <section className="container py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              variants={SlideUp(i * 0.15)}
              initial="hidden"
              whileInView="show"
              className="bg-white/60 shadow-lg rounded-2xl p-6 text-center group hover:bg-lightYellow transition-colors duration-300"
            >
              <div className="text-darkGreen text-3xl flex justify-center mb-2 group-hover:scale-125 transition-transform duration-300">{s.icon}</div>
              <h3 className="text-3xl font-league font-bold">{s.value}</h3>
              <p className="text-sm text-dark/60 mt-1">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Story */}
      <section className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 place-items-center">
          <div className="relative">
            <motion.div
    initial={{ opacity: 0, x: -100, y: 100 }}
    whileInView={{ opacity: 1, x: 0, y: 0 }}
    whileHover={{ scale: 1.1 }}
    transition={{ duration: 0.8, delay: 0.3 }}
    className="relative z-10 w-[280px] h-[280px] rounded-full overflow-hidden"
  >
    <img
      src={chef2}
      alt="Chef"
      className="w-full h-full object-cover"
    />
  </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute top-1/2 right-1/2 translate-x-1/2 -translate-y-1/2 h-[320px] w-[320px] bg-lightYellow rounded-full -z-0"
            />
          </div>
          <div className="space-y-5 lg:max-w-[440px]">
            <motion.h2
              variants={SlideUp(0.5)}
              initial="hidden"
              whileInView="show"
              className="text-5xl md:text-6xl uppercase font-semibold font-league"
            >
              Our Story Started in 2010
            </motion.h2>
            <motion.p variants={SlideUp(0.8)} initial="hidden" whileInView="show" className="text-dark/70">
              What started as a small family kitchen in the heart of Lahore has grown into one of the most beloved restaurants in the city. We believe food is more than just fuel — it is a memory, a feeling, and a celebration.
            </motion.p>
            <motion.p variants={SlideUp(1)} initial="hidden" whileInView="show" className="text-dark/70">
              Every recipe is passed down through generations, perfected over years, and cooked fresh every single day. We never compromise on quality or authenticity.
            </motion.p>
          </div>
        </div>
      </section>

     {/* Team */}
<section className="container py-16">
  <motion.h2
    variants={SlideUp(0)}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true }}
    className="text-4xl font-league font-bold uppercase text-center mb-12"
  >
    Meet Our <span className="text-darkGreen">Chefs</span>
  </motion.h2>
  <motion.div
    variants={containerVariant}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0.1 }}
    className="grid grid-cols-1 sm:grid-cols-3 gap-8"
  >
    {team.map((member, i) => (
      <Link to={`/chefs/${i + 1}`} key={i}>
        <motion.div
          variants={{ hidden: { y: 40, opacity: 0, scale: 0.97 }, show: { y: 0, opacity: 1, scale: 1, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } } }}
          whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
          className="group bg-white/60 shadow-xl rounded-2xl p-6 text-center cursor-pointer"
        >
          <img
            src={member.img}
            alt={member.name}
            className="w-32 h-32 rounded-full object-cover mx-auto img-shadow group-hover:scale-110 transition-transform duration-500"
          />
          <h3 className="text-xl font-league font-bold mt-4">{member.name}</h3>
          <p className="text-darkGreen text-sm mt-1">{member.role}</p>
          <p className="text-dark/40 text-xs mt-2">View Profile →</p>
        </motion.div>
      </Link>
    ))}
  </motion.div>

  {/* View All Chefs Button */}
  <motion.div
    variants={SlideUp(0.5)}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true }}
    className="text-center mt-12"
  >
    <Link to="/chefs">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="btn-primary px-12 text-base"
      >
        View All Chefs
      </motion.button>
    </Link>
  </motion.div>
</section>
       <GalleryPreview />
      <BookTable />
         
      <Footer />
    </div>
  );
};

export default AboutPage;
