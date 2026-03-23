import Food from "../assets/food/food.png";
import creamyAvocado from "../assets/food/creamy Avocado.jpg";
import blackcavierpancake from "../assets/food/black cavier pancake.png";
import chocolatecake from "../assets/food/chocolate cake.png";
import chocolaterole from "../assets/food/chocolate role.png";
import MashedSweetPotatoes from "../assets/food/Mashed Sweet Potatoes.jpg";
import Mangopanecake from "../assets/food/Mango panecake.png";
import Creamycupcakes from "../assets/food/Creamy cupcakes.png";
import banner from "../assets/food/banner.png";
import chickenfajitaTaquitos from "../assets/food/chicken fajita Taquitos.png";
import Grilledsteak from "../assets/food/Grilled steak.jpg";
import LambShanks from "../assets/food/Lamb Shanks.jpg";
import Radishkabab from "../assets/food/Radish kabab.png";
import porkkabab from "../assets/food/pork kabab.png";
import vegansalad from "../assets/food/vegan  salad.jpg";
import rostedSalmon from "../assets/food/rosted Salmon.jpg";

export const sweetDishes = [
  {
    id: 's1', name: 'Yellow Goddess Smoothie', price: '$5.99', img: Food, category: 'sweet', delay: 0.1,
    desc: 'A vibrant blend of tropical fruits',
    description: 'A vibrant, refreshing blend of mango, pineapple, and banana, enriched with turmeric and honey. This golden smoothie is packed with antioxidants, vitamins, and natural energy — the perfect healthy start to your day.',
    ingredients: ['Mango', 'Pineapple', 'Banana', 'Turmeric', 'Honey', 'Coconut Milk'],
    calories: '320 kcal', prepTime: '10 min', servings: '1',
  },
  {
    id: 's2', name: 'Creamy Avocado', price: '$4.50', img: creamyAvocado, category: 'sweet', delay: 0.4,
    desc: 'Smooth avocado with a creamy twist',
    description: 'A silky smooth avocado dish topped with fresh cream, herbs, and a drizzle of olive oil. Served chilled, this dish is rich in healthy fats and has a luxuriously creamy texture that melts in your mouth.',
    ingredients: ['Avocado', 'Fresh Cream', 'Olive Oil', 'Herbs', 'Lemon Zest', 'Sea Salt'],
    calories: '280 kcal', prepTime: '15 min', servings: '2',
  },
  {
    id: 's3', name: 'Black Cavier Pancake', price: '$3.99', img: blackcavierpancake, category: 'sweet', delay: 0.8,
    desc: 'Fluffy pancakes with black caviar',
    description: 'Delicate, fluffy pancakes topped with luxurious black caviar and a dollop of sour cream. A unique fusion of sweet and savory that creates an extraordinary taste experience for the refined palate.',
    ingredients: ['Flour', 'Eggs', 'Black Caviar', 'Sour Cream', 'Butter', 'Chives'],
    calories: '410 kcal', prepTime: '20 min', servings: '2',
  },
  {
    id: 's4', name: 'Chocolate Cake', price: '$4.00', img: chocolatecake, category: 'sweet', delay: 1.2,
    desc: 'Rich layered chocolate indulgence',
    description: 'A rich, moist multi-layered chocolate cake made with premium dark cocoa, filled with velvety ganache, and topped with smooth chocolate frosting. Every bite is a celebration of deep, intense chocolate flavor.',
    ingredients: ['Dark Cocoa', 'Flour', 'Eggs', 'Butter', 'Ganache', 'Vanilla'],
    calories: '520 kcal', prepTime: '45 min', servings: '8',
  },
  {
    id: 's5', name: 'Chocolate Role', price: '$6.50', img: chocolaterole, category: 'sweet', delay: 0.1,
    desc: 'Swirled chocolate roll cake',
    description: 'A beautifully swirled chocolate Swiss roll filled with light whipped cream and rich cocoa sponge. Soft, airy, and perfectly balanced in sweetness — a classic dessert that never fails to impress.',
    ingredients: ['Cocoa Sponge', 'Whipped Cream', 'Dark Chocolate', 'Powdered Sugar', 'Eggs'],
    calories: '380 kcal', prepTime: '35 min', servings: '6',
  },
  {
    id: 's6', name: 'Mashed Sweet Potatoes', price: '$5.00', img: MashedSweetPotatoes, category: 'sweet', delay: 0.4,
    desc: 'Velvety sweet potato comfort dish',
    description: 'Smooth, velvety mashed sweet potatoes whipped with butter, cinnamon, and a hint of nutmeg. This comforting dish brings warmth and natural sweetness to your table, perfect as a dessert or a side.',
    ingredients: ['Sweet Potatoes', 'Butter', 'Cinnamon', 'Nutmeg', 'Brown Sugar', 'Cream'],
    calories: '290 kcal', prepTime: '25 min', servings: '4',
  },
  {
    id: 's7', name: 'Mango Panecake', price: '$4.99', img: Mangopanecake, category: 'sweet', delay: 0.8,
    desc: 'Tropical mango fluffy pancakes',
    description: 'Light and fluffy pancakes bursting with fresh mango flavor, drizzled with mango coulis and topped with whipped cream. A tropical delight that brings sunshine to every bite.',
    ingredients: ['Fresh Mango', 'Flour', 'Eggs', 'Milk', 'Mango Coulis', 'Whipped Cream'],
    calories: '350 kcal', prepTime: '20 min', servings: '3',
  },
  {
    id: 's8', name: 'Creamy Cupcakes', price: '$5.50', img: Creamycupcakes, category: 'sweet', delay: 1.2,
    desc: 'Soft cupcakes with cream frosting',
    description: 'Perfectly soft vanilla cupcakes topped with generous swirls of velvety cream cheese frosting and decorated with colorful sprinkles. Each cupcake is baked fresh and is as beautiful as it is delicious.',
    ingredients: ['Flour', 'Butter', 'Vanilla', 'Cream Cheese', 'Powdered Sugar', 'Eggs'],
    calories: '310 kcal', prepTime: '30 min', servings: '12',
  },
];

export const mainDishes = [
  {
    id: 'm1', name: 'Grilled Chicken Platter', price: '$12.99', img: banner, category: 'main', delay: 0.1,
    desc: 'Juicy grilled chicken with sides',
    description: 'A hearty platter of perfectly grilled, juicy chicken marinated in herbs and spices, served alongside roasted vegetables, creamy mashed potatoes, and a rich garlic sauce. A complete, satisfying meal.',
    ingredients: ['Chicken', 'Herbs', 'Garlic', 'Olive Oil', 'Roasted Veggies', 'Mashed Potatoes'],
    calories: '650 kcal', prepTime: '35 min', servings: '2',
  },
  {
    id: 'm2', name: 'Chicken Fajita Taquitos', price: '$11.50', img: chickenfajitaTaquitos, category: 'main', delay: 0.4,
    desc: 'Crispy taquitos with fajita filling',
    description: 'Crispy golden taquitos stuffed with seasoned chicken fajita filling, sautéed peppers, and onions, served with fresh salsa, guacamole, and sour cream. A Mexican-inspired delight packed with bold flavors.',
    ingredients: ['Chicken', 'Bell Peppers', 'Onions', 'Tortillas', 'Salsa', 'Guacamole'],
    calories: '580 kcal', prepTime: '30 min', servings: '3',
  },
  {
    id: 'm3', name: 'Grilled Steak', price: '$14.99', img: Grilledsteak, category: 'main', delay: 0.8,
    desc: 'Premium cut steak grilled to perfection',
    description: 'A premium cut steak grilled to your preferred doneness, seasoned with sea salt, black pepper, and rosemary butter. Served with crispy fries and a side salad — a timeless classic for meat lovers.',
    ingredients: ['Premium Steak', 'Sea Salt', 'Black Pepper', 'Rosemary', 'Butter', 'Garlic'],
    calories: '720 kcal', prepTime: '25 min', servings: '1',
  },
  {
    id: 'm4', name: 'Lamb Shanks', price: '$9.00', img: LambShanks, category: 'main', delay: 1.2,
    desc: 'Slow-braised tender lamb shanks',
    description: 'Slow-braised lamb shanks cooked for hours in a rich red wine and tomato sauce until fall-off-the-bone tender. Served over creamy polenta and garnished with fresh herbs — an elegant comfort food classic.',
    ingredients: ['Lamb Shanks', 'Red Wine', 'Tomatoes', 'Rosemary', 'Garlic', 'Polenta'],
    calories: '680 kcal', prepTime: '3 hrs', servings: '2',
  },
  {
    id: 'm5', name: 'Radish Kabab', price: '$13.50', img: Radishkabab, category: 'main', delay: 0.1,
    desc: 'Spiced radish kababs on skewers',
    description: 'Uniquely spiced radish kababs skewered and grilled to smoky perfection. Marinated in a blend of aromatic spices and fresh herbs, these kababs are juicy, flavorful, and a delightful twist on traditional kababs.',
    ingredients: ['Radish', 'Spices', 'Fresh Herbs', 'Yogurt Marinade', 'Onion', 'Lemon'],
    calories: '420 kcal', prepTime: '40 min', servings: '4',
  },
  {
    id: 'm6', name: 'Pork Kabab', price: '$10.99', img: porkkabab, category: 'main', delay: 0.4,
    desc: 'Smoky grilled pork kababs',
    description: 'Succulent pork kababs marinated overnight in a blend of spices, grilled over open flame to smoky perfection. Served with flatbread, fresh onion rings, and a tangy mint chutney for the ultimate flavor experience.',
    ingredients: ['Pork', 'Spice Marinade', 'Onion', 'Mint Chutney', 'Flatbread', 'Lemon'],
    calories: '560 kcal', prepTime: '45 min', servings: '3',
  },
  {
    id: 'm7', name: 'Vegan Salad', price: '$11.00', img: vegansalad, category: 'main', delay: 0.8,
    desc: 'Fresh colorful vegan salad bowl',
    description: 'A vibrant, colorful bowl of fresh seasonal vegetables, chickpeas, quinoa, and avocado, dressed in a zesty lemon-tahini dressing. Light, nutritious, and bursting with flavors — a celebration of plant-based eating.',
    ingredients: ['Quinoa', 'Chickpeas', 'Avocado', 'Cherry Tomatoes', 'Cucumber', 'Tahini'],
    calories: '380 kcal', prepTime: '15 min', servings: '2',
  },
  {
    id: 'm8', name: 'Roasted Salmon', price: '$8.50', img: rostedSalmon, category: 'main', delay: 1.2,
    desc: 'Herb-crusted oven roasted salmon',
    description: 'A beautiful fillet of salmon roasted with a crispy herb crust, lemon butter sauce, and served alongside steamed asparagus and wild rice. Rich in omega-3s and bursting with fresh, clean flavors.',
    ingredients: ['Salmon Fillet', 'Herbs', 'Lemon Butter', 'Asparagus', 'Wild Rice', 'Garlic'],
    calories: '490 kcal', prepTime: '30 min', servings: '2',
  },
];

export const allDishes = [...sweetDishes, ...mainDishes];