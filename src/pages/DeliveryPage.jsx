import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';
import { SlideUp } from '../components/Hero';
import { IoAddOutline, IoRemoveOutline, IoTrashOutline, IoCheckmarkCircleOutline, IoTimeOutline, IoCalendarOutline } from 'react-icons/io5';
import { FaCreditCard, FaMoneyBillWave, FaMobileAlt, FaGlobe } from 'react-icons/fa';


const DeliveryPage = () => {
  const { cartItems, updateQuantity, removeFromCart, totalPrice, clearCart } = useCart();
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', area: '', zipCode: '', notes: '',
    // Card fields
    cardNumber: '', cardExpiry: '', cardCvv: '', cardHolder: '',
    // Mobile wallet
    mobileWallet: '', walletNumber: '',
    // Gateway
    gateway: '',
    // Delivery time
    deliveryOption: 'asap', scheduleDate: '', scheduleTime: '',
  });
  const [errors, setErrors] = useState({});
  const [paymentMethod, setPaymentMethod] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.firstName.trim()) errs.firstName = 'Required';
    if (!form.lastName.trim()) errs.lastName = 'Required';
    if (!form.email.trim()) errs.email = 'Required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Invalid email';
    if (!form.phone.trim()) errs.phone = 'Required';
    else if (!/^\+?[\d\s\-()]{7,15}$/.test(form.phone)) errs.phone = 'Invalid phone';
    if (!form.address.trim()) errs.address = 'Required';
    if (!form.city.trim()) errs.city = 'Required';
    if (!form.area.trim()) errs.area = 'Required';
    if (!paymentMethod) errs.payment = 'Please select a payment method';
    if (paymentMethod === 'card') {
      if (!form.cardHolder.trim()) errs.cardHolder = 'Required';
      if (!form.cardNumber.trim()) errs.cardNumber = 'Required';
      else if (!/^\d{16}$/.test(form.cardNumber.replace(/\s/g, ''))) errs.cardNumber = 'Invalid card number';
      if (!form.cardExpiry.trim()) errs.cardExpiry = 'Required';
      if (!form.cardCvv.trim()) errs.cardCvv = 'Required';
      else if (!/^\d{3,4}$/.test(form.cardCvv)) errs.cardCvv = 'Invalid CVV';
    }
    if (paymentMethod === 'mobile') {
      if (!form.mobileWallet) errs.mobileWallet = 'Select wallet';
      if (!form.walletNumber.trim()) errs.walletNumber = 'Required';
    }
    if (paymentMethod === 'gateway') {
      if (!form.gateway) errs.gateway = 'Select gateway';
    }
    if (form.deliveryOption === 'schedule') {
      if (!form.scheduleDate) errs.scheduleDate = 'Required';
      if (!form.scheduleTime) errs.scheduleTime = 'Required';
    }
    if (cartItems.length === 0) errs.cart = 'Your cart is empty';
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
    setOrderPlaced(true);
    clearCart();
  };

  const inputClass = (field) =>
    `w-full px-4 py-3 rounded-xl border-2 bg-white/70 focus:outline-none focus:border-darkGreen transition-colors duration-200 text-sm ${errors[field] ? 'border-red-400' : 'border-lightYellow'}`;

  const deliveryTotal = totalPrice + 2.99;

  const getPaymentLabel = () => {
    if (paymentMethod === 'cash') return 'Cash on Delivery';
    if (paymentMethod === 'card') return 'Debit/Credit Card';
    if (paymentMethod === 'mobile') return form.mobileWallet ? (form.mobileWallet === 'jazzcash' ? 'JazzCash' : 'Easypaisa') : 'Mobile Wallet';
    if (paymentMethod === 'gateway') return form.gateway ? (form.gateway === 'stripe' ? 'Stripe' : 'PayFast') : 'Online Gateway';
    return '';
  };

  if (orderPlaced) {
    return (
      <div className="overflow-x-hidden bg-white2 text-dark min-h-screen">
        <Navbar />
        <div className="container py-24 flex flex-col items-center justify-center text-center">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', duration: 0.8 }}>
            <IoCheckmarkCircleOutline size={100} className="text-darkGreen mx-auto" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="text-4xl md:text-6xl font-league font-bold uppercase mt-8"
          >
            Order Confirmed! 🎉
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
            className="mt-6 bg-lightYellow rounded-2xl p-8 max-w-lg w-full"
          >
            <p className="text-xl font-semibold text-dark">
              Thank you, <strong>{form.firstName} {form.lastName}</strong>! 🙏
            </p>
            <p className="text-dark/70 mt-3 leading-relaxed">
              Your delicious order is being prepared with love by our talented chefs. Expect it at your door within <strong>30–40 minutes</strong>. 🚀
            </p>
            <div className="mt-4 space-y-1 text-sm text-dark/60">
              <p>📧 Confirmation sent to <strong>{form.email}</strong></p>
              <p>📍 Delivering to: <strong>{form.address}, {form.area}, {form.city}</strong></p>
              {form.deliveryOption === 'schedule' && (
                <p>🕐 Scheduled for: <strong>{form.scheduleDate} at {form.scheduleTime}</strong></p>
              )}
            </div>
            <p className="mt-4 font-bold text-darkGreen text-lg">💳 Payment: {getPaymentLabel()}</p>
          </motion.div>
          <motion.a href="/" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="btn-primary mt-8 inline-block">
            Back to Home
          </motion.a>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="overflow-x-hidden bg-white2 text-dark min-h-screen">
      <Navbar />

      <section className="relative overflow-hidden py-12">
        <motion.div
          initial={{ opacity: 0, rotate: 60, x: 200, y: 100 }}
          animate={{ opacity: 1, rotate: 40, x: 0, y: 0 }}
          className="w-[1200px] h-[1200px] rounded-3xl bg-lightYellow absolute top-[-40%] left-[60%] z-0"
        />
        <div className="container relative z-10">
         <div className="text-center mb-10">
  {/* Watermark text */}
  <p className="text-dark/10 font-league uppercase text-7xl md:text-9xl select-none pointer-events-none leading-none hidden md:block">
    DELIVERY
  </p>

  <motion.h1
    variants={SlideUp(0.3)} initial="hidden" animate="show"
    className="text-4xl md:text-6xl font-league font-bold uppercase md:-mt-10 relative z-10"
  >
    Delivery <span className="text-outline text-transparent">Details</span>
  </motion.h1>
</div>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

              {/* LEFT SIDE */}
              <motion.div variants={SlideUp(0.4)} initial="hidden" animate="show" className="space-y-5">

                {/* Personal Info */}
                <div className="bg-white/60 shadow-lg rounded-2xl p-6">
                  <h3 className="text-xl font-league font-bold mb-5 text-darkGreen">Personal Information</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <input type="text" name="firstName" placeholder="First Name" value={form.firstName} onChange={handleChange} className={inputClass('firstName')} />
                      {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
                    </div>
                    <div>
                      <input type="text" name="lastName" placeholder="Last Name" value={form.lastName} onChange={handleChange} className={inputClass('lastName')} />
                      {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                    <div>
                      <input type="email" name="email" placeholder="Email Address" value={form.email} onChange={handleChange} className={inputClass('email')} />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>
                    <div>
                      <input type="tel" name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} className={inputClass('phone')} />
                      {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                    </div>
                  </div>
                </div>

                {/* Delivery Address */}
                <div className="bg-white/60 shadow-lg rounded-2xl p-6">
                  <h3 className="text-xl font-league font-bold mb-5 text-darkGreen">Delivery Address</h3>
                  <div className="space-y-4">
                    <div>
                      <input type="text" name="address" placeholder="Street Address" value={form.address} onChange={handleChange} className={inputClass('address')} />
                      {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <input type="text" name="city" placeholder="City" value={form.city} onChange={handleChange} className={inputClass('city')} />
                        {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                      </div>
                      <div>
                        <input type="text" name="area" placeholder="Area / Town" value={form.area} onChange={handleChange} className={inputClass('area')} />
                        {errors.area && <p className="text-red-500 text-xs mt-1">{errors.area}</p>}
                      </div>
                    </div>
                    <input type="text" name="zipCode" placeholder="ZIP / Postal Code (optional)" value={form.zipCode} onChange={handleChange} className={inputClass('zipCode')} />
                    <textarea name="notes" rows={3} placeholder="Special instructions or delivery notes..." value={form.notes} onChange={handleChange} className={`${inputClass('notes')} resize-none`} />
                  </div>
                </div>

                {/* Delivery Options */}
                <div className="bg-white/60 shadow-lg rounded-2xl p-6">
                  <h3 className="text-xl font-league font-bold mb-5 text-darkGreen flex items-center gap-2">
                    <IoTimeOutline size={22} /> Delivery Time
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { id: 'asap', label: '🚀 ASAP', sub: '30–40 minutes' },
                      { id: 'schedule', label: '📅 Schedule', sub: 'Pick date & time' },
                    ].map(opt => (
                      <motion.button
                        key={opt.id}
                        type="button"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setForm({ ...form, deliveryOption: opt.id })}
                        className={`p-4 rounded-xl border-2 text-left transition-all duration-200 ${form.deliveryOption === opt.id ? 'border-darkGreen bg-darkGreen/10' : 'border-lightYellow bg-white/50 hover:border-darkGreen'}`}
                      >
                        <p className="font-bold text-sm">{opt.label}</p>
                        <p className="text-xs text-dark/50 mt-1">{opt.sub}</p>
                      </motion.button>
                    ))}
                  </div>

                  <AnimatePresence>
                    {form.deliveryOption === 'schedule' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="grid grid-cols-2 gap-4 mt-4 overflow-hidden"
                      >
                        <div>
                          <input type="date" name="scheduleDate" value={form.scheduleDate} onChange={handleChange}
                            min={new Date().toISOString().split('T')[0]}
                            className={inputClass('scheduleDate')}
                          />
                          {errors.scheduleDate && <p className="text-red-500 text-xs mt-1">{errors.scheduleDate}</p>}
                        </div>
                        <div>
                          <input type="time" name="scheduleTime" value={form.scheduleTime} onChange={handleChange} className={inputClass('scheduleTime')} />
                          {errors.scheduleTime && <p className="text-red-500 text-xs mt-1">{errors.scheduleTime}</p>}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Payment Method */}
                <div className="bg-white/60 shadow-lg rounded-2xl p-6">
                  <h3 className="text-xl font-league font-bold mb-5 text-darkGreen">Payment Method</h3>
                  {errors.payment && <p className="text-red-500 text-xs mb-3">{errors.payment}</p>}

                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { id: 'cash', label: 'Cash on Delivery', sub: 'Pay when delivered', icon: <FaMoneyBillWave size={20} /> },
                      { id: 'card', label: 'Debit / Credit Card', sub: 'Visa · Mastercard', icon: <FaCreditCard size={20} /> },
                      { id: 'mobile', label: 'Mobile Wallet', sub: 'JazzCash · Easypaisa', icon: <FaMobileAlt size={20} /> },
                      { id: 'gateway', label: 'Online Gateway', sub: 'Stripe · PayFast', icon: <FaGlobe size={20} /> },
                    ].map(pm => (
                      <motion.button
                        key={pm.id}
                        type="button"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => { setPaymentMethod(pm.id); setErrors({ ...errors, payment: '' }); }}
                        className={`flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all duration-200 ${paymentMethod === pm.id ? 'border-darkGreen bg-darkGreen/10 text-darkGreen' : 'border-lightYellow bg-white/50 text-dark/70 hover:border-darkGreen'}`}
                      >
                        <div className={`shrink-0 ${paymentMethod === pm.id ? 'text-darkGreen' : 'text-dark/40'}`}>{pm.icon}</div>
                        <div>
                          <p className="font-bold text-xs">{pm.label}</p>
                          <p className="text-xs text-dark/40">{pm.sub}</p>
                        </div>
                      </motion.button>
                    ))}
                  </div>

                  {/* Dynamic payment fields */}
                  <AnimatePresence>

                    {/* Card Fields */}
                    {paymentMethod === 'card' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-5 space-y-3 overflow-hidden"
                      >
                        <div>
                          <input type="text" name="cardHolder" placeholder="Card Holder Name" value={form.cardHolder} onChange={handleChange} className={inputClass('cardHolder')} />
                          {errors.cardHolder && <p className="text-red-500 text-xs mt-1">{errors.cardHolder}</p>}
                        </div>
                        <div>
                          <input type="text" name="cardNumber" placeholder="Card Number (16 digits)" maxLength={16} value={form.cardNumber} onChange={handleChange} className={inputClass('cardNumber')} />
                          {errors.cardNumber && <p className="text-red-500 text-xs mt-1">{errors.cardNumber}</p>}
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <input type="text" name="cardExpiry" placeholder="Expiry (MM/YY)" value={form.cardExpiry} onChange={handleChange} className={inputClass('cardExpiry')} />
                            {errors.cardExpiry && <p className="text-red-500 text-xs mt-1">{errors.cardExpiry}</p>}
                          </div>
                          <div>
                            <input type="password" name="cardCvv" placeholder="CVV" maxLength={4} value={form.cardCvv} onChange={handleChange} className={inputClass('cardCvv')} />
                            {errors.cardCvv && <p className="text-red-500 text-xs mt-1">{errors.cardCvv}</p>}
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* Mobile Wallet Fields */}
                    {paymentMethod === 'mobile' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-5 space-y-3 overflow-hidden"
                      >
                        <div className="grid grid-cols-2 gap-3">
                          {['jazzcash', 'easypaisa'].map(w => (
                            <motion.button
                              key={w}
                              type="button"
                              whileHover={{ scale: 1.02 }}
                              onClick={() => { setForm({ ...form, mobileWallet: w }); setErrors({ ...errors, mobileWallet: '' }); }}
                              className={`p-3 rounded-xl border-2 font-bold text-sm transition-all ${form.mobileWallet === w ? 'border-darkGreen bg-darkGreen/10 text-darkGreen' : 'border-lightYellow text-dark/60 hover:border-darkGreen'}`}
                            >
                              {w === 'jazzcash' ? '🟠 JazzCash' : '🟢 Easypaisa'}
                            </motion.button>
                          ))}
                        </div>
                        {errors.mobileWallet && <p className="text-red-500 text-xs">{errors.mobileWallet}</p>}
                        <div>
                          <input type="tel" name="walletNumber" placeholder="Registered Mobile Number" value={form.walletNumber} onChange={handleChange} className={inputClass('walletNumber')} />
                          {errors.walletNumber && <p className="text-red-500 text-xs mt-1">{errors.walletNumber}</p>}
                        </div>
                      </motion.div>
                    )}

                    {/* Gateway Fields */}
                    {paymentMethod === 'gateway' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-5 space-y-3 overflow-hidden"
                      >
                        <div className="grid grid-cols-2 gap-3">
                          {['stripe', 'payfast'].map(g => (
                            <motion.button
                              key={g}
                              type="button"
                              whileHover={{ scale: 1.02 }}
                              onClick={() => { setForm({ ...form, gateway: g }); setErrors({ ...errors, gateway: '' }); }}
                              className={`p-3 rounded-xl border-2 font-bold text-sm transition-all ${form.gateway === g ? 'border-darkGreen bg-darkGreen/10 text-darkGreen' : 'border-lightYellow text-dark/60 hover:border-darkGreen'}`}
                            >
                              {g === 'stripe' ? '🌐 Stripe' : '🇵🇰 PayFast'}
                            </motion.button>
                          ))}
                        </div>
                        {errors.gateway && <p className="text-red-500 text-xs">{errors.gateway}</p>}
                        <p className="text-xs text-dark/40 bg-lightYellow/50 rounded-xl p-3">
                          You will be redirected to <strong>{form.gateway === 'stripe' ? 'Stripe' : 'PayFast'}</strong> secure payment page after placing the order.
                        </p>
                      </motion.div>
                    )}

                  </AnimatePresence>
                </div>
              </motion.div>

              {/* RIGHT SIDE — Order Summary */}
              <motion.div variants={SlideUp(0.5)} initial="hidden" animate="show" className="space-y-5">
                <div className="bg-white/60 shadow-lg rounded-2xl p-6 sticky top-24">
                  <h3 className="text-xl font-league font-bold mb-5 text-darkGreen">Your Order</h3>
                  {errors.cart && <p className="text-red-500 text-sm mb-3">{errors.cart}</p>}

                  {cartItems.length === 0 ? (
                    <div className="text-center py-8 text-dark/40">
                      <p>No items in cart</p>
                      <a href="/menu" className="text-darkGreen font-semibold text-sm mt-2 inline-block hover:underline">Browse Menu</a>
                    </div>
                  ) : (
                    <>
                      <div className="space-y-3 max-h-64 overflow-y-auto">
                        <AnimatePresence>
                          {cartItems.map(item => (
                            <motion.div
                              key={item.id}
                              layout
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              className="flex items-center gap-3 bg-white/50 rounded-xl p-3"
                            >
                              <img src={item.img} alt={item.name} className="w-12 h-12 object-contain img-shadow rounded-lg" />
                              <div className="flex-1 min-w-0">
                                <p className="font-semibold text-sm truncate">{item.name}</p>
                                <p className="text-yellow-500 text-xs">{item.price}</p>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                  className="h-6 w-6 bg-dark text-white rounded-full flex items-center justify-center hover:bg-darkGreen transition-colors text-xs"
                                >
                                  <IoRemoveOutline size={12} />
                                </button>
                                <span className="w-5 text-center text-sm font-bold">{item.quantity}</span>
                                <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                  className="h-6 w-6 bg-darkGreen text-white rounded-full flex items-center justify-center hover:bg-dark transition-colors text-xs"
                                >
                                  <IoAddOutline size={12} />
                                </button>
                              </div>
                              <p className="text-sm font-bold w-16 text-right">${(parseFloat(item.price.replace('$', '')) * item.quantity).toFixed(2)}</p>
                              <button type="button" onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-600">
                                <IoTrashOutline size={16} />
                              </button>
                            </motion.div>
                          ))}
                        </AnimatePresence>
                      </div>

                      <div className="border-t-2 border-lightYellow mt-5 pt-4 space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-dark/60">Subtotal</span>
                          <span>${totalPrice.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-dark/60">Delivery Fee</span>
                          <span>$2.99</span>
                        </div>

                        {/* Delivery Time */}
                        <div className="flex justify-between text-sm">
                          <span className="text-dark/60">Delivery Time</span>
                          <span className="text-darkGreen font-semibold">
                            {form.deliveryOption === 'asap' ? '🚀 ASAP (30–40 min)' : form.scheduleDate && form.scheduleTime ? `📅 ${form.scheduleDate} ${form.scheduleTime}` : '📅 Scheduled'}
                          </span>
                        </div>

                        {/* Payment Method */}
                        {paymentMethod && (
                          <div className="flex justify-between text-sm">
                            <span className="text-dark/60">Payment</span>
                            <span className="text-darkGreen font-semibold">{getPaymentLabel()}</span>
                          </div>
                        )}

                        <div className="flex justify-between font-bold text-xl pt-2 border-t border-lightYellow">
                          <span>Total</span>
                          <span className="text-darkGreen">${deliveryTotal.toFixed(2)}</span>
                        </div>
                      </div>
                    </>
                  )}

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="btn-primary w-full mt-6 text-lg"
                  >
                    Place Order
                  </motion.button>
                </div>
              </motion.div>

            </div>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DeliveryPage; 