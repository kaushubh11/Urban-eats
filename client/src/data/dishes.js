// Sample data. Will come from MongoDB once the menu API is built.
// `spins` marks top-down photos, which are preferred for the rotating category icons.
export const dishes = [
  { id: 'tandoori-pizza', name: 'Tandoori paneer pizza', category: 'Pizza', veg: true, price: 299, rating: 4.8, minutes: 28, spins: true, tint: '#ffe3d8', description: 'Smoky paneer, onion, peppers and molten cheese.' },
  { id: 'chicken-biryani', name: 'Chicken dum biryani', category: 'Biryani', veg: false, price: 279, rating: 4.9, minutes: 32, spins: true, tint: '#fdeadf', description: 'Slow-cooked basmati with chicken and fried onion.' },
  { id: 'garden-salad', name: 'Garden crunch salad', category: 'Salad', veg: true, price: 169, rating: 4.6, minutes: 18, spins: true, tint: '#f7e3ec', description: 'Crisp leaves and ripe baby tomatoes.' },
  { id: 'cherry-drip-cake', name: 'Cherry drip cake', category: 'Cake', veg: true, price: 349, rating: 4.8, minutes: 25, spins: false, tint: '#fbdde2', description: 'Chocolate sponge, cream and glossy cherries.' },
  { id: 'garlic-cheese-pizza', name: 'Garlic cheese pizza', category: 'Pizza', veg: true, price: 249, rating: 4.6, minutes: 26, spins: true, tint: '#fdeadf', description: 'A golden crust under creamy cheese and garlic.' },
  { id: 'masala-biryani', name: 'Masala chicken biryani', category: 'Biryani', veg: false, price: 299, rating: 4.7, minutes: 34, spins: false, tint: '#ffe3d8', description: 'Saffron rice topped with a spiced chicken leg.' },
  { id: 'tabbouleh-bowl', name: 'Tabbouleh bowl', category: 'Salad', veg: true, price: 199, rating: 4.5, minutes: 20, spins: true, tint: '#ffe3d8', description: 'Chopped herbs, tomato and lemon in red leaves.' },
  { id: 'pink-cherry-cake', name: 'Pink cherry cake', category: 'Cake', veg: true, price: 329, rating: 4.6, minutes: 25, spins: false, tint: '#fbdde2', description: 'Whipped pink cream with a dark chocolate drip.' },
  { id: 'ham-mushroom-pizza', name: 'Ham and mushroom slice', category: 'Pizza', veg: false, price: 149, rating: 4.4, minutes: 20, spins: true, tint: '#f7e3ec', description: 'One big wood-fired slice with fresh basil.' },
  { id: 'leafy-salad', name: 'Green leaf salad', category: 'Salad', veg: true, price: 149, rating: 4.4, minutes: 15, spins: true, tint: '#f7e3ec', description: 'Tender greens and radicchio, lightly dressed.' },
  { id: 'chocolate-dome', name: 'Chocolate crunch dome', category: 'Cake', veg: true, price: 189, rating: 4.7, minutes: 18, spins: true, tint: '#fdeadf', description: 'Nutty milk chocolate shell with a soft centre.' },
].map((dish) => ({ ...dish, image: `/dishes/${dish.id}.webp` }))

export const findDish = (id) => dishes.find((dish) => dish.id === id)

export const categories = ['All', ...new Set(dishes.map((dish) => dish.category))]

export const heroDishes = [
  { id: 'tandoori-pizza', background: '#d2301c', text: '#ffffff' },
  { id: 'chicken-biryani', background: '#43142f', text: '#ffffff' },
  { id: 'garden-salad', background: '#ffb8a3', text: '#2b0f12' },
  { id: 'tabbouleh-bowl', background: '#8b1a45', text: '#ffffff' },
].map((slide) => ({ ...findDish(slide.id), ...slide }))
