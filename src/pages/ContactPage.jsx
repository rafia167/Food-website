import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { SlideUp } from '../components/Hero';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock, FaPaperPlane } from 'react-icons/fa';

const ContactPage = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Invalid email address';
    if (form.phone && !/^\+?[\d\s\-()]{7,15}$/.test(form.phone)) errs.phone = 'Invalid phone number';
    if (!form.subject.trim()) errs.subject = 'Subject is required';
    if (!form.message.trim()) errs.message = 'Message is required';
    else if (form.message.trim().length < 20) errs.message = 'Message must be at least 20 characters';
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
  };

  const inputClass = (field) =>
    `w-full px-4 py-3 rounded-xl border-2 bg-white/70 focus:outline-none focus:border-darkGreen transition-colors duration-200 ${errors[field] ? 'border-red-400' : 'border-lightYellow'}`;

  const contactInfo = [
    { icon: <FaMapMarkerAlt />, label: 'Address', value: '24 Food Street, Lahore, Pakistan' },
    { icon: <FaPhoneAlt />, label: 'Phone', value: '+92 300 1234567' },
    { icon: <FaEnvelope />, label: 'Email', value: 'contact@food.com' },
    { icon: <FaClock />, label: 'Hours', value: 'Mon - Sun: 8:00 AM - 10:00 PM' },
  ];

  return (
    <div className="overflow-x-hidden bg-white2 text-dark min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden py-16">
        <motion.div
          initial={{ opacity: 0, rotate: 60, x: 200, y: 100 }}
          animate={{ opacity: 1, rotate: 40, x: 0, y: 0 }}
          className="w-[1200px] h-[1200px] rounded-3xl bg-lightYellow absolute top-[-40%] left-[60%] z-0"
        />
        <div className="container relative z-10 text-center">
  {/* Watermark text */}
  <p className="text-dark/10 font-league uppercase text-7xl md:text-9xl select-none pointer-events-none leading-none hidden md:block">
    CONTACT US
  </p>

  <motion.h1
    variants={SlideUp(0.4)}
    initial="hidden"
    animate="show"
    className="text-5xl md:text-7xl font-league font-bold uppercase md:-mt-14 relative z-10"
  >
    Get In <span className="text-outline text-transparent">Touch</span>
  </motion.h1>

  <motion.p variants={SlideUp(0.7)} initial="hidden" animate="show" className="mt-4 text-dark/70 max-w-lg mx-auto">
    Have a question, feedback or reservation? We would love to hear from you!
  </motion.p>
</div>    
  </section>

      {/* Contact Grid */}
      <section className="container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Info Cards */}
          <div className="space-y-5">
            {contactInfo.map((info, i) => (
              <motion.div
                key={i}
                variants={SlideUp(i * 0.10)}
                initial="hidden"
                whileInView="show"
                className="bg-white/60 shadow-lg rounded-2xl p-5 flex items-start gap-4 hover:bg-lightYellow transition-colors duration-300 group"
              >
                <div className="text-darkGreen text-xl mt-1 group-hover:scale-125 transition-transform duration-300">{info.icon}</div>
                <div>
                  <h4 className="font-bold font-league text-lg">{info.label}</h4>
                  <p className="text-dark/70 text-sm">{info.value}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Contact Form */}
          <motion.div
            variants={SlideUp(0.4)}
            initial="hidden"
            whileInView="show"
            className="lg:col-span-2 bg-white/60 shadow-xl rounded-2xl p-8"
          >
            {submitted ? (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center justify-center h-full py-16 text-center"
              >
                <div className="text-darkGreen text-6xl mb-6"><FaPaperPlane /></div>
                <h3 className="text-3xl font-league font-bold mb-3">Message Sent!</h3>
                <p className="text-dark/70">Thank you for reaching out, <strong>{form.name}</strong>! We will get back to you within 24 hours.</p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', subject: '', message: '' }); }}
                  className="btn-primary mt-8"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <>
                <h3 className="text-2xl font-league font-bold mb-6">Send Us a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <input type="text" name="name" placeholder="Your Full Name" value={form.name} onChange={handleChange} className={inputClass('name')} />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <input type="email" name="email" placeholder="Your Email" value={form.email} onChange={handleChange} className={inputClass('email')} />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <input type="tel" name="phone" placeholder="Phone (optional)" value={form.phone} onChange={handleChange} className={inputClass('phone')} />
                      {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                    </div>
                    <div>
                      <input type="text" name="subject" placeholder="Subject" value={form.subject} onChange={handleChange} className={inputClass('subject')} />
                      {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject}</p>}
                    </div>
                  </div>
                  <div>
                    <textarea name="message" rows={5} placeholder="Write your message here..." value={form.message} onChange={handleChange} className={`${inputClass('message')} resize-none`} />
                    {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    className="btn-primary flex items-center gap-2 w-full justify-center text-lg"
                  >
                    <FaPaperPlane /> Send Message
                  </motion.button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactPage;
