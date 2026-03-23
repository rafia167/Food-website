import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SlideUp } from './Hero';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaFacebookF, FaTwitter, FaPinterestP, FaInstagram, FaYoutube } from 'react-icons/fa';

const BookTable = () => {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', guests: '', date: '', time: '', requests: ''
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Invalid email';
    if (!form.phone.trim()) errs.phone = 'Phone is required';
    if (!form.guests) errs.guests = 'Select guests';
    if (!form.date) errs.date = 'Date is required';
    if (!form.time) errs.time = 'Time is required';
    return errs;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', email: '', phone: '', guests: '', date: '', time: '', requests: '' });
    }, 4000);
  };

  const inputClass = (field) =>
    `w-full px-4 py-3 rounded-xl border-2 bg-white/80 focus:outline-none focus:border-darkGreen transition-colors duration-200 text-sm font-sans ${errors[field] ? 'border-red-400' : 'border-lightYellow'}`;

  return (
   <section className="container py-16 md:py-10">


      {/* Section Heading */}
      <div className="text-center mb-12">
        <motion.p
          variants={SlideUp(0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-darkGreen font-semibold tracking-[0.3em] text-sm mb-3"
        >
          ✦ ✦ ✦
        </motion.p>

        <div className="relative">
          <p className="hidden md:block text-dark/10 font-league uppercase text-7xl lg:text-9xl select-none pointer-events-none leading-none">
            RESERVE A TABLE
          </p>
          <motion.h2
            variants={SlideUp(0.4)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="md:absolute md:inset-0 flex items-center justify-center text-3xl md:text-5xl font-league font-bold"
          >
            Dine With Us —{' '}
            <span className="text-darkGreen ml-3">Reserve Now</span>
          </motion.h2>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Form — Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="lg:col-span-2 bg-white/60 shadow-xl rounded-2xl p-6 md:p-8"
        >
          {submitted ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: -30 }}
              transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="flex flex-col items-center justify-center py-16 text-center"
            >
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2, duration: 0.6, type: 'spring', bounce: 0.5 }}
                className="text-6xl mb-4"
              >
                🍽️
              </motion.div>

              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="text-3xl font-league font-bold mb-3"
              >
                Table Booked!
              </motion.h3>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="text-dark/70 max-w-sm"
              >
                Thank you, <strong>{form.name}</strong>! Your table for{' '}
                <strong>{form.guests}</strong> guests on <strong>{form.date}</strong> at{' '}
                <strong>{form.time}</strong> is confirmed. We look forward to seeing you!
              </motion.p>

              {/* Progress bar */}
              <motion.div className="w-full max-w-xs bg-dark/10 rounded-full h-1.5 mt-8 overflow-hidden">
                <motion.div
                  initial={{ width: '100%' }}
                  animate={{ width: '0%' }}
                  transition={{ duration: 4, ease: 'linear' }}
                  className="h-full bg-darkGreen rounded-full"
                />
              </motion.div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="text-xs text-dark/40 mt-2"
              >
                Form will reset automatically...
              </motion.p>

            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-semibold text-dark/60 mb-1 block">Your Name *</label>
                  <input type="text" name="name" placeholder="Ex. John Doe" value={form.name} onChange={handleChange} className={inputClass('name')} />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label className="text-xs font-semibold text-dark/60 mb-1 block">Email *</label>
                  <input type="email" name="email" placeholder="example@gmail.com" value={form.email} onChange={handleChange} className={inputClass('email')} />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-semibold text-dark/60 mb-1 block">Phone Number *</label>
                  <input type="tel" name="phone" placeholder="Enter Phone Number" value={form.phone} onChange={handleChange} className={inputClass('phone')} />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>
                <div>
                  <label className="text-xs font-semibold text-dark/60 mb-1 block">Number of Guests *</label>
                  <select name="guests" value={form.guests} onChange={handleChange} className={inputClass('guests')}>
                    <option value="">Select</option>
                    {[1,2,3,4,5,6,7,8,9,10].map(n => (
                      <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                    <option value="10+">10+ Guests</option>
                  </select>
                  {errors.guests && <p className="text-red-500 text-xs mt-1">{errors.guests}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-semibold text-dark/60 mb-1 block">Date of Reservation *</label>
                  <input type="date" name="date" value={form.date} onChange={handleChange} className={inputClass('date')} min={new Date().toISOString().split('T')[0]} />
                  {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
                </div>
                <div>
                  <label className="text-xs font-semibold text-dark/60 mb-1 block">Time of Reservation *</label>
                  <input type="time" name="time" value={form.time} onChange={handleChange} className={inputClass('time')} />
                  {errors.time && <p className="text-red-500 text-xs mt-1">{errors.time}</p>}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-dark/60 mb-1 block">Special Requests</label>
                <textarea
                  name="requests"
                  rows={3}
                  placeholder="Enter Here"
                  value={form.requests}
                  onChange={handleChange}
                  className={`${inputClass('requests')} resize-none`}
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                type="submit"
                className="btn-primary px-10 text-base"
              >
                Book A Table
              </motion.button>

            </form>
          )}
        </motion.div>

        {/* Info Card — Right Side */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          whileHover={{ scale: 1.02, boxShadow: '0 25px 50px rgba(0,0,0,0.3)' }}
          className="bg-dark text-white rounded-2xl p-6 md:p-8 space-y-6"
        >
          <div>
            <h4 className="text-lightYellow font-league text-xl font-bold mb-2">Address</h4>
            <p className="text-white/70 text-sm flex items-start gap-2">
              <FaMapMarkerAlt className="mt-0.5 text-lightYellow shrink-0" />
              24 Food Street, Gulberg III, Lahore, Pakistan
            </p>
          </div>

          <div>
            <h4 className="text-lightYellow font-league text-xl font-bold mb-2">Contact</h4>
            <p className="text-white/70 text-sm flex items-center gap-2">
              <FaPhoneAlt className="text-lightYellow shrink-0" />
              +92 300 1234567
            </p>
            <p className="text-white/70 text-sm flex items-center gap-2 mt-2">
              <FaEnvelope className="text-lightYellow shrink-0" />
              contact@food.com
            </p>
          </div>

          <div>
            <h4 className="text-lightYellow font-league text-xl font-bold mb-2">Open Time</h4>
            <div className="text-white/70 text-sm space-y-1">
              <div className="flex justify-between gap-4">
                <span>Monday – Friday</span>
                <span className="text-white font-semibold">11:00 AM – 10:00 PM</span>
              </div>
              <div className="flex justify-between gap-4">
                <span>Saturday – Sunday</span>
                <span className="text-white font-semibold">09:00 AM – 11:00 PM</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lightYellow font-league text-xl font-bold mb-3">Stay Connected</h4>
            <div className="flex gap-3 flex-wrap">
              {[
                { icon: <FaFacebookF />, href: '#' },
                { icon: <FaTwitter />, href: '#' },
                { icon: <FaPinterestP />, href: '#' },
                { icon: <FaInstagram />, href: '#' },
                { icon: <FaYoutube />, href: '#' },
              ].map((s, i) => (
                <motion.a
                  key={i}
                  href={s.href}
                  whileHover={{ scale: 1.2, backgroundColor: '#05ab54' }}
                  className="h-9 w-9 bg-white/10 rounded-full flex items-center justify-center text-white text-sm transition-colors duration-200"
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default BookTable;