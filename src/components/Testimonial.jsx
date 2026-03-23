import React from "react";
import porkkabab from "../assets/food/pork kabab.png";
import { motion } from "framer-motion";
import { SlideUp } from "./Hero";
import { Link } from "react-router-dom";

const Testimonial = () => {
  return (
    <section>
      <div className="container pt-40 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 place-items-center">
          <div className="space-y-5 lg:max-w-[400px]">
  {/* quote */}
  <motion.p
    variants={SlideUp(0.4)}
    initial="hidden"
    whileInView="show"
    className="text-xl font-serif relative z-10"
  >
    "The food quality is absolutely amazing! Every dish is fresh,
    flavorful, and perfectly prepared. The service is fast and
    friendly, and I always enjoy ordering from here. Highly
    recommended for anyone who loves delicious food."
  </motion.p>

  {/* John Doe */}
  <div className="flex items-center gap-3">
    <motion.img
      variants={SlideUp(0.8)}
      initial="hidden"
      whileInView="show"
src="data:image/jpeg;base64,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"      alt=""
      className="w-14 h-14 rounded-full object-cover"
    />
    <motion.div
      variants={SlideUp(1.2)}
      initial="hidden"
      whileInView="show"
    >
      <h2 className="text-xl font-bold">John Doe</h2>
      <p className="text-sm">Food Enthusiast</p>
    </motion.div>
  </div>

  {/* Button — John Doe ke baad */}
  <motion.div
    variants={SlideUp(1.4)}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true }}
  >
    <Link to="/testimonials">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="btn-primary px-10"
      >
        View All Reviews
      </motion.button>
    </Link>
  </motion.div>
</div>

         
   
          <div className="relative">
            <motion.img
              initial={{ opacity: 0, x: -100, y: 100 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              whileHover={{ scale: 1.2, rotate: 15, x: 50, y: -50 }}
              transition={{
                duration: 0.8,
                delay: 0.5,
                scale: { duration: 0.5 },
              }}
              src={porkkabab}
              alt=""
              className="relative z-10 w-full lg:max-w-[280px] img-shadow rounded-full "
            />
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute top-[50%] right-[50%] transform translate-x-[50%] 
            translate-y-[-50%] h-[320px] w-[320px]  bg-lightYellow rounded-full"
            ></motion.div>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Testimonial;
