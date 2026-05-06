export const defaultMenuCategories = [
  { id: 'breakfast-dinner', label: 'Breakfast & Dinner' },
  { id: 'chinese-starter', label: 'Chinese Starter' },
  { id: 'non-veg-main', label: 'Non-Veg Main Course' },
  { id: 'veg-main', label: 'Veg Main Course' }
];

export const defaultMenuItems = {
  'breakfast-dinner': [
    { name: 'Plain Dosa', price: '₹69', desc: 'Crispy and flavorful South Indian specialty, perfectly thin and golden-brown.' },
    { name: 'Podi Dosa', price: '₹109', desc: 'Crispy dosa with a unique blend of traditional spices.' },
    { name: 'Masala Dosa', price: '₹109', desc: 'Classic thin crepe stuffed with a spiced potato filling.' },
    { name: 'Onion Masala Dosa', price: '₹149', desc: 'Irresistible dosa bursting with sautéed onions and potato masala.' },
    { name: 'Egg Kothu Parotta', price: '₹139', desc: 'Shredded parotta, eggs, and aromatic spices sautéed together.' },
    { name: 'Ghee Dosa', price: '₹160', desc: 'Traditional crispy dosa enriched with pure ghee.' }
  ],
  'chinese-starter': [
    { name: 'Chicken 65 [Dry/Semi]', price: '₹250', desc: 'Deep-fried spicy chicken chunks marinated with ginger and garlic.' },
    { name: 'Chilli Chicken [Dry/Semi]', price: '₹250', desc: 'Tender chicken pieces sautéed with bell peppers in a spicy soy sauce.' },
    { name: 'Dragon Chicken', price: '₹280', desc: 'Crispy chicken strips tossed in a sweet and spicy sauce.' },
    { name: 'Gobi Manchurian', price: '₹180', desc: 'Crispy cauliflower florets tossed in a tangy Manchurian sauce.' },
    { name: 'Veg Manchurian', price: '₹180', desc: 'Deep-fried vegetable balls in a savory Chinese gravy.' }
  ],
  'non-veg-main': [
    { name: 'Chicken Masala', price: '₹240', desc: 'Traditional chicken curry cooked in a thick gravy.' },
    { name: 'Butter Chicken', price: '₹280', desc: 'Velvety tomato-based gravy with grilled chicken, enriched with butter.' },
    { name: 'Kadai Chicken', price: '₹260', desc: 'Spicy chicken dish cooked with fresh tomatoes and bell peppers.' },
    { name: 'Chicken Tikka Masala', price: '₹290', desc: 'Roasted chicken chunks in a spiced, creamy tomato sauce.' },
    { name: 'Mutton Masala', price: '₹380', desc: 'Succulent mutton slow-cooked in a spicy onion-tomato gravy.' }
  ],
  'veg-main': [
    { name: 'Paneer Butter Masala', price: '₹190', desc: 'Soft cottage cheese cubes in a creamy, buttery tomato gravy.' },
    { name: 'Kadai Paneer', price: '₹200', desc: 'Cottage cheese cooked with ground spices, bell peppers, and onions.' },
    { name: 'Mix Veg Curry', price: '₹160', desc: 'Assortment of seasonal vegetables in a flavorful spiced gravy.' },
    { name: 'Dal Fry', price: '₹130', desc: 'Yellow lentils tempered with ghee, cumin seeds, garlic, and chilies.' },
    { name: 'Mushroom Masala', price: '₹180', desc: 'Fresh mushrooms sautéed with onions and tomatoes in a rich gravy.' }
  ]
};
