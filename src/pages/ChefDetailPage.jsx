import React from 'react';
import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { SlideUp } from '../components/Hero';
import { chefsData } from './ChefsPage';
import { FaEnvelope, FaPhone, FaBriefcase, FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';

const ChefDetailPage = () => {
  const { id } = useParams();
  const chef = chefsData.find(c => c.id === parseInt(id));

  if (!chef) return (
    <div className="min-h-screen flex items-center justify-center bg-white2">
      <div className="text-center">
        <h2 className="text-3xl font-league font-bold mb-4">Chef Not Found</h2>
        <Link to="/chefs" className="btn-primary">Back to Chefs</Link>
      </div>
    </div>
  );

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
          <motion.p
            variants={SlideUp(0.2)}
            initial="hidden"
            animate="show"
            className="text-darkGreen font-semibold tracking-[0.3em] text-sm mb-3"
          >
            ✦ ✦ ✦
          </motion.p>
          <p className="text-dark/10 font-league uppercase text-6xl md:text-8xl select-none pointer-events-none leading-none hidden md:block">
            CHEF DETAILS
          </p>
          <motion.h1
            variants={SlideUp(0.4)}
            initial="hidden"
            animate="show"
            className="text-5xl md:text-8xl font-league font-bold uppercase relative z-10"
          >
            <span className="text-outline text-transparent">Chef </span>
            <span>Details</span>
          </motion.h1>
          <motion.p
            variants={SlideUp(0.5)}
            initial="hidden"
            animate="show"
            className="text-dark/50 mt-4 text-sm"
          >
            {chef.role} · {chef.experience}
          </motion.p>
        </div>
      </section>
      {/* Detail Section */}
      <section className="container py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Left */}
          <motion.div variants={SlideUp(0.3)} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl mb-6">
              <img src={chef.img} alt={chef.name} className="w-full h-80 object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/40 to-transparent" />
            </div>
            <div className="bg-white/70 shadow-xl rounded-2xl p-6 space-y-4">
              <h2 className="text-2xl font-league font-bold">{chef.name}</h2>
              <p className="text-darkGreen font-semibold text-sm">{chef.role}</p>
              <div className="space-y-3 pt-2">
                {[
                  { icon: FaEnvelope, text: chef.email },
                  { icon: FaPhone, text: chef.phone },
                  { icon: FaBriefcase, text: chef.experience },
                ].map(({ icon: Icon, text }, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-dark/70">
                    <div className="w-8 h-8 bg-darkGreen/10 rounded-full flex items-center justify-center text-darkGreen">
                      <Icon size={13} />
                    </div>
                    {text}
                  </div>
                ))}
              </div>
              <div className="pt-4">
                <p className="text-xs font-semibold text-dark/40 uppercase tracking-widest mb-3">Connect Now</p>
                <div className="flex gap-3">
                  {[FaFacebookF, FaInstagram, FaTwitter, FaYoutube].map((Icon, i) => (
                    <motion.a key={i} href="#"
                      whileHover={{ scale: 1.2, backgroundColor: '#05ab54', color: '#fff' }}
                      className="w-9 h-9 bg-dark/10 rounded-full flex items-center justify-center text-dark text-sm transition-colors duration-200"
                    >
                      <Icon size={14} />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right */}
          <motion.div variants={SlideUp(0.4)} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="bg-white/70 shadow-xl rounded-2xl p-8">
              <h3 className="text-2xl font-league font-bold mb-4">
                About <span className="text-darkGreen">{chef.name}</span>
              </h3>
              <p className="text-dark/60 leading-relaxed">{chef.bio}</p>
            </div>

            <div className="bg-white/70 shadow-xl rounded-2xl p-8">
              <h3 className="text-2xl font-league font-bold mb-3">Skills</h3>
              <p className="text-dark/50 text-sm mb-6 leading-relaxed">
                Our chef combines technical mastery with creative passion, delivering exceptional dining experiences.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-5">
                {chef.skills.map((skill, i) => (
                  <div key={i}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm text-dark/70">{skill.name}</span>
                      <span className="text-sm font-bold text-darkGreen">{skill.value}%</span>
                    </div>
                    <div className="w-full bg-dark/10 rounded-full h-2 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.value}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: i * 0.1, ease: 'easeOut' }}
                        className="h-full bg-darkGreen rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Link to="/chefs">
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                className="px-8 py-3 mt-6 rounded-full border-2 border-darkGreen text-darkGreen font-semibold hover:bg-darkGreen hover:text-white transition-all duration-300"
              >
                ← All Chefs
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ChefDetailPage;