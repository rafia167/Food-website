import Food from "../assets/food/food.png";
import creamyAvocado from "../assets/food/creamy Avocado.jpg";
import blackcavierpancake from "../assets/food/black cavier pancake.png";
import chocolatecake from "../assets/food/chocolate cake.png";
import chocolaterole from "../assets/food/chocolate role.png";
import MashedSweetPotatoes from "../assets/food/Mashed Sweet Potatoes.jpg";
import Mangopanecake from "../assets/food/Mango panecake.png";
//import soufflépancakes from "../assets/food/soufflé pancakes.jpg";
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
  { id: 's1', name: 'Yellow Goddess Smoothie', price: '$5.99', img: Food, category: 'sweet', delay: 0.1, },
  { id: 's2', name: 'Creamy Avocado', price: '$4.50', img: creamyAvocado, category: 'sweet', delay: 0.4, },
  { id: 's3', name: 'Black Cavier Pancake', price: '$3.99', img: blackcavierpancake, category: 'sweet', delay: 0.8, },
  { id: 's4', name: 'chocolate Cake', price: '$4.00', img: chocolatecake, category: 'sweet', delay: 1.2,},
  { id: 's5', name: 'chocolate Role', price: '$6.50', img: chocolaterole, category: 'sweet', delay: 0.1, },
  { id: 's6', name: 'Mashed Sweet Potatoes', price: '$5.00', img: MashedSweetPotatoes, category: 'sweet', delay: 0.4,},
  { id: 's7', name: ' Mango Panecake', price: '$4.99', img: Mangopanecake, category: 'sweet', delay: 0.8, },
  { id: 's8', name: 'Creamy Cupcakes', price: '$5.50', img: Creamycupcakes, category: 'sweet', delay: 1.2,},
];

export const mainDishes = [
  { id: 'm1', name: 'Grilled Chicken Platter', price: '$12.99', img: banner, category: 'main', delay: 0.1, },
  { id: 'm2', name: 'Chicken Fajita Taquitos', price: '$11.50', img: chickenfajitaTaquitos, category: 'main', delay: 0.4, },
  { id: 'm3', name: 'Grilled Steak', price: '$14.99', img: Grilledsteak, category: 'main', delay: 0.8, },
  { id: 'm4', name: 'Lamb Shanks', price: '$9.00', img: LambShanks, category: 'main',delay: 1.2, },
  { id: 'm5', name: 'Radish kabab', price: '$13.50', img: Radishkabab, category: 'main', delay: 0.1,},
  { id: 'm6', name: 'Pork kabab', price: '$10.99', img: porkkabab, category: 'main', delay: 0.4, },
  { id: 'm7', name: 'Vegan Salad', price: '$11.00', img: vegansalad, category: 'main', delay: 0.8, },
  { id: 'm8', name: 'Rosted Salmon', price: '$8.50', img: rostedSalmon, category: 'main', delay: 1.2, },
];

export const allDishes = [...sweetDishes, ...mainDishes];
