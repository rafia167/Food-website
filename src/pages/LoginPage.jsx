import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { SlideUp } from '../components/Hero';
import { IoEyeOutline, IoEyeOffOutline, IoMailOutline, IoLockClosedOutline } from 'react-icons/io5';
import { FaGoogle, FaFacebookF } from 'react-icons/fa';
import Logo from '../assets/food/logo.png';

const LoginPage = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const errs = {};
    if (!isLogin && !form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Invalid email';
    if (!form.password.trim()) errs.password = 'Password is required';
    else if (form.password.length < 6) errs.password = 'Minimum 6 characters';
    if (!isLogin && form.password !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match';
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
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      navigate('/');
    }, 2000);
  };

  const inputClass = (field) =>
    `w-full pl-11 pr-4 py-3 rounded-xl border-2 bg-white/80 focus:outline-none focus:border-darkGreen transition-colors duration-200 text-sm ${errors[field] ? 'border-red-400' : 'border-lightYellow'}`;

  return (
    <div className="min-h-screen bg-white2 flex overflow-hidden">

      {/* Left Side — Decorative */}
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
        className="hidden lg:flex lg:w-1/2 bg-dark relative overflow-hidden flex-col items-center justify-center p-12"
      >
        {/* Background decoration */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="w-[500px] h-[500px] rounded-full bg-darkGreen/20 absolute top-[-100px] left-[-100px]"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="w-[400px] h-[400px] rounded-full bg-lightYellow/10 absolute bottom-[-80px] right-[-80px]"
        />

        {/* Content */}
        <div className="relative z-10 text-center space-y-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.4, type: 'spring', bounce: 0.4 }}
          >
            <img src={Logo} alt="Logo" className="w-28 mx-auto" />
          </motion.div>

          <motion.h2
            variants={SlideUp(0.5)}
            initial="hidden"
            animate="show"
            className="text-5xl font-league font-bold uppercase text-white leading-tight"
          >
            Welcome to <br />
            <span className="text-lightYellow">Foodies</span>
          </motion.h2>

          <motion.p
            variants={SlideUp(0.7)}
            initial="hidden"
            animate="show"
            className="text-white/60 leading-relaxed max-w-sm mx-auto"
          >
            Discover the finest flavors, book your table, and experience dining like never before.
          </motion.p>

          {/* Food images row */}
          <motion.div
            variants={SlideUp(0.9)}
            initial="hidden"
            animate="show"
            className="flex justify-center gap-4 mt-8"
          >
            {[
              'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=100&q=80',
              'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=100&q=80',
              'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=100&q=80',
            ].map((src, i) => (
              <motion.img
                key={i}
                src={src}
                alt=""
                whileHover={{ scale: 1.1, y: -5 }}
                className="w-16 h-16 rounded-full object-cover border-2 border-lightYellow/50 shadow-xl"
              />
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Right Side — Form */}
      <motion.div
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
        className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12 relative"
      >
        {/* Background decoration mobile */}
        <motion.div
          initial={{ opacity: 0, rotate: 60, x: 200, y: 100 }}
          animate={{ opacity: 1, rotate: 40, x: 0, y: 0 }}
          className="w-[800px] h-[800px] rounded-3xl bg-lightYellow absolute top-[-30%] left-[50%] z-0 lg:hidden"
        />

        <div className="w-full max-w-md relative z-10">

          {/* Logo mobile */}
          <div className="lg:hidden text-center mb-8">
            <img src={Logo} alt="Logo" className="w-20 mx-auto" />
          </div>

          {/* Toggle */}
          <div className="bg-white/60 rounded-2xl p-1 flex mb-8 shadow-md">
            {['Login', 'Sign Up'].map((tab, i) => (
              <motion.button
                key={tab}
                whileTap={{ scale: 0.97 }}
                onClick={() => { setIsLogin(i === 0); setErrors({}); setForm({ name: '', email: '', password: '', confirmPassword: '' }); }}
                className={`flex-1 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
                  (i === 0 && isLogin) || (i === 1 && !isLogin)
                    ? 'bg-darkGreen text-white shadow-lg'
                    : 'text-dark/60 hover:text-dark'
                }`}
              >
                {tab}
              </motion.button>
            ))}
          </div>

          {/* Heading */}
          <motion.div
            key={isLogin ? 'login' : 'signup'}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-league font-bold uppercase">
              {isLogin ? (
                <><span className="text-outline text-transparent">Welcome </span><span>Back!</span></>
              ) : (
                <><span className="text-outline text-transparent">Create </span><span>Account</span></>
              )}
            </h1>
            <p className="text-dark/50 text-sm mt-2">
              {isLogin ? 'Sign in to continue your delicious journey.' : 'Join us and start your food experience today.'}
            </p>
          </motion.div>

          {/* Success message */}
          <AnimatePresence>
            {success && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="bg-darkGreen/10 border-2 border-darkGreen rounded-xl p-4 mb-6 text-center"
              >
                <p className="text-darkGreen font-semibold text-sm">
                  {isLogin ? '✅ Login successful! Redirecting...' : '✅ Account created! Redirecting...'}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Name — signup only */}
            <AnimatePresence>
              {!isLogin && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-dark/40">
                      <IoMailOutline size={18} />
                    </span>
                    <input
                      type="text"
                      name="name"
                      placeholder="Full Name"
                      value={form.name}
                      onChange={handleChange}
                      className={inputClass('name')}
                    />
                  </div>
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Email */}
            <div>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-dark/40">
                  <IoMailOutline size={18} />
                </span>
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={handleChange}
                  className={inputClass('email')}
                />
              </div>
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-dark/40">
                  <IoLockClosedOutline size={18} />
                </span>
                <input
                  type={showPass ? 'text' : 'password'}
                  name="password"
                  placeholder="Password"
                  value={form.password}
                  onChange={handleChange}
                  className={`${inputClass('password')} pr-11`}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-dark/40 hover:text-darkGreen transition-colors"
                >
                  {showPass ? <IoEyeOffOutline size={18} /> : <IoEyeOutline size={18} />}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
            </div>

            {/* Confirm Password — signup only */}
            <AnimatePresence>
              {!isLogin && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-dark/40">
                      <IoLockClosedOutline size={18} />
                    </span>
                    <input
                      type={showConfirmPass ? 'text' : 'password'}
                      name="confirmPassword"
                      placeholder="Confirm Password"
                      value={form.confirmPassword}
                      onChange={handleChange}
                      className={`${inputClass('confirmPassword')} pr-11`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPass(!showConfirmPass)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-dark/40 hover:text-darkGreen transition-colors"
                    >
                      {showConfirmPass ? <IoEyeOffOutline size={18} /> : <IoEyeOutline size={18} />}
                    </button>
                  </div>
                  {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Forgot Password */}
            {isLogin && (
              <div className="text-right">
                <a href="#" className="text-xs text-darkGreen hover:underline font-semibold">
                  Forgot Password?
                </a>
              </div>
            )}

            {/* Submit */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              className="btn-primary w-full py-3 text-base mt-2"
            >
              {isLogin ? 'Login' : 'Create Account'}
            </motion.button>

          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-dark/10" />
            <span className="text-dark/40 text-xs font-semibold">OR CONTINUE WITH</span>
            <div className="flex-1 h-px bg-dark/10" />
          </div>

          {/* Social Login */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: <FaGoogle size={18} />, label: 'Google' },
              { icon: <FaFacebookF size={18} />, label: 'Facebook' },
            ].map((s, i) => (
              <motion.button
                key={i}
                whileHover={{ scale: 1.03, backgroundColor: '#f6d876' }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-lightYellow bg-white/60 text-dark font-semibold text-sm transition-all duration-200"
              >
                {s.icon} {s.label}
              </motion.button>
            ))}
          </div>

          {/* Bottom link */}
          <p className="text-center text-sm text-dark/50 mt-6">
            {isLogin ? "Don't have an account? " : 'Already have an account? '}
            <button
              onClick={() => { setIsLogin(!isLogin); setErrors({}); }}
              className="text-darkGreen font-bold hover:underline"
            >
              {isLogin ? 'Sign Up' : 'Login'}
            </button>
          </p>

          {/* Back to home */}
          <div className="text-center mt-4">
            <Link to="/" className="text-xs text-dark/40 hover:text-darkGreen transition-colors">
              ← Back to Home
            </Link>
          </div>

        </div>
      </motion.div>
    </div>
  );
};

export default LoginPage;