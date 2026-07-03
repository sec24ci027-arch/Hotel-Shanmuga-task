export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  categories: string[];
  isSignature?: boolean;
}

export const menuItems: MenuItem[] = [
  // Signature Dishes
  {
    id: 'mini-meals',
    name: 'Mini Meals',
    description: 'Mini South Indian meals on banana leaf with rice, sambar, rasam, poriyal, kootu, curd, and pickle.',
    price: 120,
    image: '/images/menu/mini-meals.jpg',
    categories: ['Meals'],
    isSignature: true,
  },
  {
    id: 'regular-meals',
    name: 'Regular Meals',
    description: 'Full South Indian meals on banana leaf with all fresh accompaniments and sweet.',
    price: 140,
    image: '/images/menu/regular-meals.jpg',
    categories: ['Meals'],
    isSignature: true,
  },
  {
    id: 'masala-dosa',
    name: 'Masala Dosa',
    description: 'Crispy golden dosa filled with traditional potato masala served with fresh coconut chutney and sambar.',
    price: 70,
    image: '/images/menu/masala-dosa.jpg',
    categories: ['Dosa'],
    isSignature: true,
  },
  {
    id: 'rava-dosa',
    name: 'Rava Dosa',
    description: 'Crispy semolina crepe with cumin and peppercorns, served with spicy chutneys and sambar.',
    price: 70,
    image: '/images/menu/rava-dosa.jpg',
    categories: ['Dosa'],
    isSignature: true,
  },
  {
    id: 'ghee-dosa',
    name: 'Ghee Dosa',
    description: 'Classic cone-shaped dosa roasted in pure ghee for a rich, aromatic flavor.',
    price: 80,
    image: '/images/menu/ghee-dosa.jpg',
    categories: ['Dosa'],
    isSignature: true,
  },
  {
    id: 'adai-aviyal',
    name: 'Adai Aviyal',
    description: 'Adai with Aviyal, a traditional mixed vegetable stew in coconut gravy.',
    price: 70,
    image: '/images/menu/adai-aviyal.jpg',
    categories: ['Healthy'],
    isSignature: true,
  },
  {
    id: 'vegetable-pulav',
    name: 'Vegetable Pulav',
    description: 'Fragrant basmati rice cooked with fresh mixed vegetables and mild aromatic spices.',
    price: 70,
    image: '/images/menu/vegetable-pulav.jpg',
    categories: ['Rice'],
    isSignature: true,
  },
  {
    id: 'poori-masala',
    name: 'Poori Masala (2)',
    description: 'Poori with potato masala, a flavorful combination of deep-fried wheat bread and spiced potatoes.',
    price: 55,
    image: '/images/menu/poori-masala.jpg',
    categories: ['Bread'],
    isSignature: true,
  },
  
  // Breakfast
  { id: 'masal-vada', name: 'Masal Vada', description: 'Crispy deep-fried lentil fritters spiced with onions, fennel, and curry leaves.', price: 25, image: '/images/menu/masal-vada.jpg', categories: ['Breakfast'] },
  { id: 'medu-vadai', name: 'Medu Vadai', description: 'Round medu vada made from urad dal, crispy outside and fluffy inside.', price: 25, image: '/images/menu/medu-vadai.jpg', categories: ['Breakfast'] },
  { id: 'idly', name: 'Idly (2)', description: 'Two soft idlis served with hot sambar and coconut chutney.', price: 30, image: '/images/menu/idly.jpg', categories: ['Breakfast'] },
  { id: 'mini-idly', name: 'Mini Idly', description: 'Mini idlis, perfectly sized for dipping in sambar and chutneys.', price: 40, image: '/images/menu/mini-idly.jpg', categories: ['Breakfast'] },
  { id: 'sambar-mini-idly', name: 'Sambhar Mini Idly', description: 'Mini idlis soaked in sambar, topped with ghee and coriander.', price: 60, image: '/images/menu/sambar-mini-idly.jpg', categories: ['Breakfast'] },
  { id: 'fried-mini-idly', name: 'Fried Mini Idly', description: 'Fried mini idlis tossed in a pan with podi and aromatic tempering.', price: 60, image: '/images/menu/fried-mini-idly.jpg', categories: ['Breakfast'] },
  { id: 'pidi-kozhakattai', name: 'Pidi Kozhakattai (2)', description: 'Traditional rice dumplings flavored with mustard seeds, urad dal, and grated coconut.', price: 40, image: '/images/menu/pidi-kozhakattai.jpg', categories: ['Breakfast'] },
  { id: 'pongal', name: 'Pongal', description: 'Ven Pongal made with rice and lentils, tempered with black pepper, cumin, and ghee.', price: 50, image: '/images/menu/pongal.jpg', categories: ['Breakfast'] },
  { id: 'arisi-upma', name: 'Arisi Upma', description: 'Rice Upma cooked with cracked rice, lentils, and a hint of coconut.', price: 45, image: '/images/menu/arisi-upma.jpg', categories: ['Breakfast'] },
  { id: 'kothumai-rava-upma', name: 'Kothumai Rava Upma', description: 'Wheat Rava Upma cooked with vegetables and mild spices.', price: 50, image: '/images/menu/kothumai-rava-upma.jpg', categories: ['Breakfast'] },
  
  // Dosa
  { id: 'plain-dosa', name: 'Plain Dosa', description: 'Plain crispy dosa made from fermented rice and lentil batter.', price: 45, image: '/images/menu/plain-dosa.jpg', categories: ['Dosa'] },
  { id: 'butter-dosa', name: 'Butter Dosa', description: 'Butter Dosa cooked with a generous dollop of butter for extra richness.', price: 75, image: '/images/menu/butter-dosa.jpg', categories: ['Dosa'] },
  { id: 'podi-dosa', name: 'Podi Dosa', description: 'Podi Dosa smeared with spicy lentil powder and sesame oil or ghee.', price: 70, image: '/images/menu/podi-dosa.jpg', categories: ['Dosa'] },
  { id: 'onion-uttappam', name: 'Onion Uttappam', description: 'Onion Uttappam topped with finely chopped onions and green chilies.', price: 60, image: '/images/menu/onion-uttappam.jpg', categories: ['Dosa'] },
  { id: 'vegetable-uttappam', name: 'Vegetable Uttappam', description: 'Vegetable Uttappam generously topped with grated carrots, onions, and tomatoes.', price: 65, image: '/images/menu/vegetable-uttappam.jpg', categories: ['Dosa'] },
  { id: 'set-dosa', name: 'Set Dosa (2)', description: 'Soft, spongy, and thick dosas served in a pair.', price: 50, image: '/images/menu/set-dosa.jpg', categories: ['Dosa'] },
  
  // Bread
  { id: 'chola-poori', name: 'Chola Poori', description: 'Poori with chole, a spicy chickpea curry.', price: 65, image: '/images/menu/chola-poori.jpg', categories: ['Bread'] },
  { id: 'chapathi-kuruma', name: 'Chapathi Kuruma (2)', description: 'Chapathi with vegetable kuruma, soft whole wheat flatbreads.', price: 60, image: '/images/menu/chapathi-kuruma.jpg', categories: ['Bread'] },
  { id: 'parotta-kuruma', name: 'Parotta Kuruma (2)', description: 'Layered parotta with kuruma, flaky South Indian flatbread.', price: 60, image: '/images/menu/parotta-kuruma.jpg', categories: ['Bread'] },
  
  // Rice
  { id: 'coconut-rice', name: 'Coconut Rice', description: 'Coconut Rice tempered with freshly grated coconut, mustard seeds, and cashews.', price: 50, image: '/images/menu/coconut-rice.jpg', categories: ['Rice'] },
  { id: 'lemon-rice', name: 'Lemon Rice', description: 'Lemon Rice tempered with lemon juice, peanuts, and turmeric.', price: 50, image: '/images/menu/lemon-rice.jpg', categories: ['Rice'] },
  { id: 'tomato-rice', name: 'Tomato Rice', description: 'Tomato Rice cooked with fresh tomatoes and South Indian spices.', price: 50, image: '/images/menu/tomato-rice.jpg', categories: ['Rice'] },
  { id: 'puliyodharai', name: 'Puliyodharai', description: 'Tamarind Rice with a perfect balance of tanginess and spice.', price: 50, image: '/images/menu/puliyodharai.jpg', categories: ['Rice'] },
  { id: 'mint-rice', name: 'Mint Rice', description: 'Mint Rice cooked with fresh mint leaves and mild spices.', price: 55, image: '/images/menu/mint-rice.jpg', categories: ['Rice'] },
  { id: 'vegetable-khichdi', name: 'Vegetable Khichdi', description: 'Vegetable Khichdi made with rice, lentils, and mixed vegetables.', price: 70, image: '/images/menu/vegetable-khichdi.jpg', categories: ['Rice'] },
];

export const filterCategories = ['All', 'Breakfast', 'Dosa', 'Bread', 'Rice', 'Meals', 'Healthy'];

export const specialities = [
  {
    id: 'spec-tiffin',
    title: 'Tiffin',
    description: 'Freshly prepared South Indian breakfast favourites served hot every morning.',
    image: '/images/menu/idly.jpg',
  },
  {
    id: 'spec-lunch',
    title: 'Lunch',
    description: 'Traditional South Indian vegetarian meals served on banana leaf with fresh accompaniments.',
    image: '/images/menu/regular-meals.jpg',
  },
  {
    id: 'spec-dinner',
    title: 'Dinner',
    description: 'Authentic evening delicacies including dosa, chapathi, parotta and kuruma.',
    image: '/images/menu/parotta-kuruma.jpg',
  },
];
