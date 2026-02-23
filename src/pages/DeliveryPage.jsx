import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';
import { SlideUp } from '../components/Hero';
import { IoAddOutline, IoRemoveOutline, IoTrashOutline, IoCheckmarkCircleOutline } from 'react-icons/io5';
import { FaCreditCard, FaMoneyBillWave, FaMobileAlt } from 'react-icons/fa';

const DeliveryPage = () => {
  const { cartItems, updateQuantity, removeFromCart, totalPrice, clearCart } = useCart();
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', area: '', zipCode: '', notes: ''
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

  if (orderPlaced) {
    return (
      <div className="overflow-x-hidden bg-white2 text-dark min-h-screen">
        <Navbar />
        <div className="container py-24 flex flex-col items-center justify-center text-center">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', duration: 0.8 }}>
            <IoCheckmarkCircleOutline size={100} className="text-darkGreen mx-auto" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-4xl md:text-6xl font-league font-bold uppercase mt-8"
          >
            Order Confirmed! 🎉
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-6 bg-lightYellow rounded-2xl p-8 max-w-lg"
          >
            <p className="text-xl font-semibold text-dark">
              Thank you, <strong>{form.firstName} {form.lastName}</strong>! 🙏
            </p>
            <p className="text-dark/70 mt-3 leading-relaxed">
              We are absolutely thrilled that you chose <strong>YummyFood</strong> for your meal today! Your delicious order is being prepared with love and care by our talented chefs. Expect it at your door within <strong>30–40 minutes</strong>. 🚀
            </p>
            <p className="mt-4 text-sm text-dark/60">A confirmation will be sent to <strong>{form.email}</strong></p>
            <p className="mt-2 font-bold text-darkGreen text-lg">Payment: {paymentMethod === 'cash' ? 'Cash on Delivery' : paymentMethod === 'card' ? 'Credit/Debit Card' : 'Mobile Payment'}</p>
          </motion.div>
          <motion.a
            href="/"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="btn-primary mt-8 inline-block"
          >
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
          <motion.h1
            variants={SlideUp(0.3)}
            initial="hidden"
            animate="show"
            className="text-4xl md:text-6xl font-league font-bold uppercase text-center mb-10"
          >
            Delivery <span className="text-outline text-transparent">Details</span>
          </motion.h1>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {/* Left: Delivery Form */}
              <motion.div variants={SlideUp(0.4)} initial="hidden" animate="show" className="space-y-5">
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

                <div className="bg-white/60 shadow-lg rounded-2xl p-6">
                  <h3 className="text-xl font-league font-bold mb-5 text-darkGreen">Payment Method</h3>
                  {errors.payment && <p className="text-red-500 text-xs mb-3">{errors.payment}</p>}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      { id: 'cash', label: 'Cash on Delivery', icon: <FaMoneyBillWave size={24} /> },
                      { id: 'card', label: 'Credit / Debit Card', icon: <FaCreditCard size={24} /> },
                      { id: 'mobile', label: 'Mobile Payment', icon: <FaMobileAlt size={24} /> },
                    ].map(pm => (
                      <motion.button
                        key={pm.id}
                        type="button"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => { setPaymentMethod(pm.id); setErrors({ ...errors, payment: '' }); }}
                        className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-200 ${paymentMethod === pm.id ? 'border-darkGreen bg-darkGreen/10 text-darkGreen' : 'border-lightYellow bg-white/50 text-dark/70 hover:border-darkGreen'}`}
                      >
                        {pm.icon}
                        <span className="text-xs font-semibold text-center">{pm.label}</span>
                      </motion.button>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Right: Order Summary */}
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
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                  className="h-6 w-6 bg-dark text-white rounded-full flex items-center justify-center hover:bg-darkGreen transition-colors text-xs"
                                >
                                  <IoRemoveOutline size={12} />
                                </button>
                                <span className="w-5 text-center text-sm font-bold">{item.quantity}</span>
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                  className="h-6 w-6 bg-darkGreen text-white rounded-full flex items-center justify-center hover:bg-dark transition-colors text-xs"
                                >
                                  <IoAddOutline size={12} />
                                </button>
                              </div>
                              <p className="text-sm font-bold w-16 text-right">${(parseFloat(item.price.replace('$','')) * item.quantity).toFixed(2)}</p>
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
