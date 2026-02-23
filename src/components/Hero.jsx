import React from "react";
import { Link } from "react-router-dom";
import Food from "../assets/food/food.png";
import Spoon from "../assets/food/spoon.png";
import Banana from "../assets/food/banana2.png";
import Leaf from "../assets/food/leaf.png";
import { motion } from "framer-motion";
import { IoCartOutline } from "react-icons/io5";

export const SlideUp =(delay)=> {
  return {
    hidden: {
      y: "100%", 
      opacity: 0,
    },
    show: {
      y: 0, 
      opacity: 1,
    transition: {
      duration: 0.6,
      delay: delay,
     },
   },
  };
};

const Hero = () => {
  return (
    <main>
      <div className="container min-h-[600px] flex justify-center relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 place-items-center justify-between">
          <div className="relative text-5xl mt-14 text-center md:text-left md:mt-0">
            <motion.h1
              variants={SlideUp(0.5)}
              initial="hidden"
              whileInView="show"
              className="relative text-5xl lg:text-7xl xl:text-8xl font-bold uppercase text-outline text-transparent"
            >
              Yummy
              <img src={Leaf} alt="" className="absolute w-[50px] top-0 right-0" />
            </motion.h1>
            <motion.h1
              variants={SlideUp(1)}
              initial="hidden"
              whileInView="show"
              className="relative text-5xl lg:text-7xl xl:text-8xl font-bold uppercase"
            >
              BREAKFAST
            </motion.h1>
            <motion.p
              variants={SlideUp(1.5)}
              initial="hidden"
              whileInView="show"
              className="text-sm"
            >
              Delicious and healthy breakfast options for a perfect start to your day!
            </motion.p>
            <Link to="/menu">
              <motion.button
                variants={SlideUp(2)}
                initial="hidden"
                whileInView="show"
                whileHover={{ scale: 1.1 }}
                className="btn-primary inline-block !mt-10 text-xl"
              >
                <IoCartOutline className="inline mr-2" />
                Order Now
              </motion.button>
            </Link>
          </div>

          <div className="relative">
            <motion.img
              initial={{ opacity: 0, rotate: 20, x: 200, y: 100 }}
              whileInView={{ opacity: 1, rotate: 0, x: 0, y: 0 }}
              transition={{ duration: 0.8 }}
              src={Food}
              alt=""
              className="w-[450px] img-shadow"
            />
            <motion.img
              initial={{ opacity: 0, rotate: 120, x: 200, y: 100 }}
              whileInView={{ opacity: 1, rotate: 75, x: 0, y: 0 }}
              transition={{ duration: 0.8 }}
              src={Spoon}
              alt=""
              className="absolute w-[350px] bottom-[-120px] -left-16 rotate-[75deg] img-shadow"
            />
            <motion.img
              initial={{ opacity: 0, rotate: 20, x: 200, y: 100 }}
              whileInView={{ opacity: 1, rotate: 0, x: 0, y: 0 }}
              transition={{ duration: 0.8 }}
              src={Banana}
              alt=""
              className="absolute w-[400px] top-[-30px] right-[-130px] md:right-[-160px] img-shadow"
            />
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, rotate: 60, x: 200, y: 100 }}
        whileInView={{ opacity: 1, rotate: 40, x: 0, y: 0 }}
        className="w-[2400px] h-[2500px] rounded-3xl bg-lightYellow absolute top-[-30%] left-[70%] z-0"
      />
    </main>
  );
};

export default Hero;
