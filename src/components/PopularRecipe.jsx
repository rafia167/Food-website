import React from 'react';
import Food from "../assets/food/food.png";
import Radishkabab from "../assets/food/Radish kabab.png";
import banner from "../assets/food/banner.png";
import { motion } from "framer-motion";
import { SlideUp } from './Hero';
import FoodCard from './FoodCard';

const PopularRecipeData = [
  {
    id: 's1',
    name: "Yellow Goddess Smoothie",
    img: Food,
    price: "$5.99",
    delay: 0.2,
    description: 'A vibrant, refreshing blend of mango, pineapple, and banana, enriched with turmeric and honey. This golden smoothie is packed with antioxidants, vitamins, and natural energy — the perfect healthy start to your day.',
    ingredients: ['Mango', 'Pineapple', 'Banana', 'Turmeric', 'Honey', 'Coconut Milk'],
    calories: '320 kcal', prepTime: '10 min', servings: '1',
    category: 'sweet',
  },
  {
    id: 'm5',
    name: "Radish Kabab",
    img: Radishkabab,
    price: "$13.50",
    delay: 0.4,
    description: 'Uniquely spiced radish kababs skewered and grilled to smoky perfection. Marinated in a blend of aromatic spices and fresh herbs, these kababs are juicy, flavorful, and a delightful twist on traditional kababs.',
    ingredients: ['Radish', 'Spices', 'Fresh Herbs', 'Yogurt Marinade', 'Onion', 'Lemon'],
    calories: '420 kcal', prepTime: '40 min', servings: '4',
    category: 'main',
  },
  {
    id: 'm1',
    name: "Grilled Chicken Platter",
    img: banner,
    price: "$12.99",
    delay: 0.8,
    description: 'A hearty platter of perfectly grilled, juicy chicken marinated in herbs and spices, served alongside roasted vegetables, creamy mashed potatoes, and a rich garlic sauce. A complete, satisfying meal.',
    ingredients: ['Chicken', 'Herbs', 'Garlic', 'Olive Oil', 'Roasted Veggies', 'Mashed Potatoes'],
    calories: '650 kcal', prepTime: '35 min', servings: '2',
    category: 'main',
  },
];

const PopularRecipe = () => {
  return (
    <section>
      <div className="container py-4">

        {/* Heading */}
        <motion.h3
          variants={SlideUp(0.5)}
          initial="hidden"
          whileInView="show"
          className='text-4xl text-center font-league font-semibold uppercase py-8'
        >
          Our Popular Recipes
        </motion.h3>

        {/* Grid */}
       <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>

          {PopularRecipeData.map((item, i) => (

            // Fixed width wrapper (THIS FIXES WIDTH ISSUE)
           // <div key={item.id} className="w-full max-w-[300px]">

              <FoodCard
                item={item}
                delay={i * 0.2 + 0.4}
              />

            //</div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default PopularRecipe;