import React, { useState } from 'react';
import './App.css'

const App = () => {
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const fruits = [
    {
      id: 1,
      name: 'Strawberry',
      price: 4.99,
      category: 'berries',
      image: 'https://placehold.co/300x300/ff6b81/ffffff?text=Strawberry',
      description: 'Sweet and juicy strawberries, perfect for desserts or snacks.',
      rating: 4.8
    },
    {
      id: 2,
      name: 'Blueberry',
      price: 5.49,
      category: 'berries',
      image: 'https://placehold.co/300x300/54a0ff/ffffff?text=Blueberry',
      description: 'Antioxidant-rich blueberries, great for smoothies and baking.',
      rating: 4.9
    },
    {
      id: 3,
      name: 'Mango',
      price: 3.99,
      category: 'tropical',
      image: 'https://placehold.co/300x300/feca57/ffffff?text=Mango',
      description: 'Sweet and fragrant mangoes, perfect for tropical fruit salads.',
      rating: 4.7
    },
    {
      id: 4,
      name: 'Pineapple',
      price: 6.99,
      category: 'tropical',
      image: 'https://placehold.co/300x300/f39c12/ffffff?text=Pineapple',
      description: 'Juicy and refreshing pineapple, ideal for grilling or juicing.',
      rating: 4.6
    },
    {
      id: 5,
      name: 'Apple',
      price: 2.49,
      category: 'orchard',
      image: 'https://placehold.co/300x300/c83349/ffffff?text=Apple',
      description: 'Crisp and sweet apples, great for snacking or baking pies.',
      rating: 4.5
    },
    {
      id: 6,
      name: 'Orange',
      price: 3.29,
      category: 'citrus',
      image: 'https://placehold.co/300x300/ff9f43/ffffff?text=Orange',
      description: 'Vitamin C packed oranges, perfect for juicing or eating fresh.',
      rating: 4.7
    },
    {
      id: 7,
      name: 'Banana',
      price: 1.99,
      category: 'tropical',
      image: 'https://placehold.co/300x300/feca57/ffffff?text=Banana',
      description: 'Creamy and nutritious bananas, great for smoothies and snacks.',
      rating: 4.4
    },
    {
      id: 8,
      name: 'Grapes',
      price: 4.29,
      category: 'orchard',
      image: 'https://placehold.co/300x300/5f27cd/ffffff?text=Grapes',
      description: 'Sweet seedless grapes, perfect for cheese boards or snacking.',
      rating: 4.6
    }
  ];

  const categories = [
    { id: 'all', name: 'All Fruits' },
    { id: 'berries', name: 'Berries' },
    { id: 'tropical', name: 'Tropical' },
    { id: 'citrus', name: 'Citrus' },
    { id: 'orchard', name: 'Orchard' }
  ];

  const filteredFruits = fruits.filter(fruit => {
    const matchesCategory = selectedCategory === 'all' || fruit.category === selectedCategory;
    const matchesSearch = fruit.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (fruit) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === fruit.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === fruit.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...fruit, quantity: 1 }];
    });
  };

  const removeFromCart = (fruitId) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === fruitId);
      if (existingItem.quantity > 1) {
        return prevCart.map(item =>
          item.id === fruitId ? { ...item, quantity: item.quantity - 1 } : item
        );
      }
      return prevCart.filter(item => item.id !== fruitId);
    });
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
  };

  const StarRating = ({ rating }) => {
    return (
      <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
        <span className="ml-1 text-sm text-gray-600">{rating}</span>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-yellow-50">
      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <h1 className="text-3xl font-bold text-green-600">🍓 FruitMart</h1>
            </div>
            
              <div className="relative flex gap-5">
                <input
                  type="text"
                  placeholder="Search fruits..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                <svg className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition duration-300 flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 11-4 0v-6m4 0V9a2 2 0 10-4 0v4.01" />
                  </svg>
                  Cart ({cart.reduce((total, item) => total + item.quantity, 0)})
                </button>
              
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="main bg-gradient-to-r from-green-400 to-blue-500 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">Fresh Fruits Delivered to Your Door</h1>
          <p className="text-xl mb-8">Handpicked, farm-fresh fruits with free delivery on orders over $50</p>
          <button className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition duration-300">
            Shop Now
          </button>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-green-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-green-100'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredFruits.map(fruit => (
              <div key={fruit.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition duration-300 transform hover:-translate-y-1">
                <div className="relative">
                  <img src={fruit.image} alt={fruit.name} className="w-full h-48 object-cover" />
                  <div className="absolute top-3 right-3 bg-green-600 text-white px-2 py-1 rounded-full text-sm font-semibold">
                    ${fruit.price.toFixed(2)}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{fruit.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{fruit.description}</p>
                  <StarRating rating={fruit.rating} />
                  <button
                    onClick={() => addToCart(fruit)}
                    className="w-full mt-4 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition duration-300 font-medium"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredFruits.length === 0 && (
            <div className="text-center py-12">
              <h3 className="text-2xl font-semibold text-gray-600">No fruits found</h3>
              <p className="text-gray-500 mt-2">Try adjusting your search or category filter</p>
            </div>
          )}
        </div>
      </section>

      {/* Cart Sidebar */}
      {cart.length > 0 && (
        <div className="fixed bottom-0 right-0 w-full md:w-96 bg-white shadow-2xl rounded-t-xl transform transition duration-300">
          <div className="p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-800">Your Cart</h3>
              <span className="text-green-600 font-semibold">Total: ${getTotalPrice()}</span>
            </div>
            <div className="max-h-64 overflow-y-auto space-y-4">
              {cart.map(item => (
                <div key={item.id} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                  <div>
                    <h4 className="font-medium text-gray-800">{item.name}</h4>
                    <p className="text-sm text-gray-600">${item.price.toFixed(2)} × {item.quantity}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center hover:bg-red-600 transition duration-300"
                    >
                      -
                    </button>
                    <span className="font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => addToCart(item)}
                      className="bg-green-500 text-white w-6 h-6 rounded-full flex items-center justify-center hover:bg-green-600 transition duration-300"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition duration-300">
              Checkout
            </button>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">🍓 FruitMart</h3>
              <p className="text-gray-400">Fresh, delicious fruits delivered to your doorstep. Quality guaranteed.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Shop</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition duration-300">All Fruits</a></li>
                <li><a href="#" className="hover:text-white transition duration-300">Seasonal Specials</a></li>
                <li><a href="#" className="hover:text-white transition duration-300">Organic Collection</a></li>
                <li><a href="#" className="hover:text-white transition duration-300">Gift Baskets</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Customer Service</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition duration-300">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition duration-300">Shipping Info</a></li>
                <li><a href="#" className="hover:text-white transition duration-300">Returns</a></li>
                <li><a href="#" className="hover:text-white transition duration-300">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Stay Connected</h4>
              <p className="text-gray-400 mb-4">Subscribe to get updates on new arrivals and special offers.</p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="px-4 py-2 w-full rounded-l-lg focus:outline-none text-gray-800"
                />
                <button className="bg-green-600 px-4 py-2 rounded-r-lg hover:bg-green-700 transition duration-300">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 FruitMart. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;