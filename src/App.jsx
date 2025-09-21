import React, { useState, useEffect } from 'react';
import './App.css'

const App = () => {
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [fruits, setFruits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);

  // Fallback fruit data in case API fails
  const getFallbackFruitData = () => {
    return [
      { id: 1, name: 'Apple', family: 'Rosaceae', order: 'Rosales', genus: 'Malus', nutritions: { carbohydrates: 11.4, protein: 0.3, fat: 0.4, calories: 52, sugar: 10.3 } },
      { id: 2, name: 'Apricot', family: 'Rosaceae', order: 'Rosales', genus: 'Prunus', nutritions: { carbohydrates: 3.9, protein: 0.5, fat: 0.1, calories: 15, sugar: 3.2 } },
      { id: 3, name: 'Avocado', family: 'Lauraceae', order: 'Laurales', genus: 'Persea', nutritions: { carbohydrates: 8.5, protein: 2.0, fat: 14.7, calories: 160, sugar: 0.7 } },
      { id: 4, name: 'Banana', family: 'Musaceae', order: 'Zingiberales', genus: 'Musa', nutritions: { carbohydrates: 22.0, protein: 1.0, fat: 0.2, calories: 89, sugar: 12.2 } },
      { id: 5, name: 'Blackberry', family: 'Rosaceae', order: 'Rosales', genus: 'Rubus', nutritions: { carbohydrates: 9.6, protein: 1.4, fat: 0.5, calories: 43, sugar: 4.9 } },
      { id: 6, name: 'Blueberry', family: 'Ericaceae', order: 'Ericales', genus: 'Vaccinium', nutritions: { carbohydrates: 14.5, protein: 0.7, fat: 0.3, calories: 57, sugar: 10.0 } },
      { id: 7, name: 'Cherry', family: 'Rosaceae', order: 'Rosales', genus: 'Prunus', nutritions: { carbohydrates: 12.0, protein: 1.0, fat: 0.3, calories: 50, sugar: 8.5 } },
      { id: 8, name: 'Coconut', family: 'Arecaceae', order: 'Arecales', genus: 'Cocos', nutritions: { carbohydrates: 15.2, protein: 3.3, fat: 33.5, calories: 354, sugar: 6.2 } },
      { id: 9, name: 'Cranberry', family: 'Ericaceae', order: 'Ericales', genus: 'Vaccinium', nutritions: { carbohydrates: 12.2, protein: 0.4, fat: 0.1, calories: 46, sugar: 4.0 } },
      { id: 10, name: 'Durian', family: 'Malvaceae', order: 'Malvales', genus: 'Durio', nutritions: { carbohydrates: 27.1, protein: 1.5, fat: 5.3, calories: 147, sugar: 6.75 } },
      { id: 11, name: 'Fig', family: 'Moraceae', order: 'Rosales', genus: 'Ficus', nutritions: { carbohydrates: 19.2, protein: 0.8, fat: 0.3, calories: 74, sugar: 16.3 } },
      { id: 12, name: 'Gooseberry', family: 'Grossulariaceae', order: 'Saxifragales', genus: 'Ribes', nutritions: { carbohydrates: 10.2, protein: 0.9, fat: 0.6, calories: 44, sugar: 0.0 } },
      { id: 13, name: 'Grape', family: 'Vitaceae', order: 'Vitales', genus: 'Vitis', nutritions: { carbohydrates: 18.1, protein: 0.7, fat: 0.2, calories: 69, sugar: 15.5 } },
      { id: 14, name: 'Grapefruit', family: 'Rutaceae', order: 'Sapindales', genus: 'Citrus', nutritions: { carbohydrates: 11.2, protein: 0.8, fat: 0.1, calories: 42, sugar: 6.9 } },
      { id: 15, name: 'Guava', family: 'Myrtaceae', order: 'Myrtales', genus: 'Psidium', nutritions: { carbohydrates: 14.3, protein: 2.6, fat: 1.0, calories: 68, sugar: 9.0 } },
      { id: 16, name: 'Kiwi', family: 'Actinidiaceae', order: 'Struthioniformes', genus: 'Actinidia', nutritions: { carbohydrates: 14.7, protein: 1.1, fat: 0.5, calories: 61, sugar: 9.0 } },
      { id: 17, name: 'Lemon', family: 'Rutaceae', order: 'Sapindales', genus: 'Citrus', nutritions: { carbohydrates: 9.0, protein: 1.1, fat: 0.2, calories: 29, sugar: 2.5 } },
      { id: 18, name: 'Lime', family: 'Rutaceae', order: 'Sapindales', genus: 'Citrus', nutritions: { carbohydrates: 8.4, protein: 0.7, fat: 0.2, calories: 30, sugar: 1.7 } },
      { id: 19, name: 'Lingonberry', family: 'Ericaceae', order: 'Ericales', genus: 'Vaccinium', nutritions: { carbohydrates: 11.3, protein: 0.8, fat: 0.3, calories: 50, sugar: 5.7 } },
      { id: 20, name: 'Lychee', family: 'Sapindaceae', order: 'Sapindales', genus: 'Litchi', nutritions: { carbohydrates: 16.5, protein: 0.8, fat: 0.4, calories: 66, sugar: 15.2 } },
      { id: 21, name: 'Mango', family: 'Anacardiaceae', order: 'Sapindales', genus: 'Mangifera', nutritions: { carbohydrates: 15.0, protein: 0.8, fat: 0.4, calories: 60, sugar: 13.7 } },
      { id: 22, name: 'Melon', family: 'Cucurbitaceae', order: 'Cucurbitales', genus: 'Cucumis', nutritions: { carbohydrates: 8.2, protein: 0.8, fat: 0.2, calories: 34, sugar: 7.9 } },
      { id: 23, name: 'Orange', family: 'Rutaceae', order: 'Sapindales', genus: 'Citrus', nutritions: { carbohydrates: 11.8, protein: 0.9, fat: 0.1, calories: 47, sugar: 9.4 } },
      { id: 24, name: 'Papaya', family: 'Caricaceae', order: 'Brassicales', genus: 'Carica', nutritions: { carbohydrates: 10.8, protein: 0.5, fat: 0.3, calories: 43, sugar: 7.8 } },
      { id: 25, name: 'Passion Fruit', family: 'Passifloraceae', order: 'Malpighiales', genus: 'Passiflora', nutritions: { carbohydrates: 22.4, protein: 2.2, fat: 0.7, calories: 97, sugar: 11.2 } },
      { id: 26, name: 'Pear', family: 'Rosaceae', order: 'Rosales', genus: 'Pyrus', nutritions: { carbohydrates: 15.2, protein: 0.4, fat: 0.1, calories: 57, sugar: 9.8 } },
      { id: 27, name: 'Persimmon', family: 'Ebenaceae', order: 'Ericales', genus: 'Diospyros', nutritions: { carbohydrates: 18.6, protein: 0.6, fat: 0.2, calories: 70, sugar: 12.5 } },
      { id: 28, name: 'Pineapple', family: 'Bromeliaceae', order: 'Poales', genus: 'Ananas', nutritions: { carbohydrates: 13.1, protein: 0.5, fat: 0.1, calories: 50, sugar: 9.9 } },
      { id: 29, name: 'Plum', family: 'Rosaceae', order: 'Rosales', genus: 'Prunus', nutritions: { carbohydrates: 11.4, protein: 0.7, fat: 0.3, calories: 46, sugar: 9.9 } },
      { id: 30, name: 'Raspberry', family: 'Rosaceae', order: 'Rosales', genus: 'Rubus', nutritions: { carbohydrates: 12.0, protein: 1.2, fat: 0.7, calories: 52, sugar: 4.4 } },
      { id: 31, name: 'Strawberry', family: 'Rosaceae', order: 'Rosales', genus: 'Fragaria', nutritions: { carbohydrates: 7.7, protein: 0.7, fat: 0.3, calories: 32, sugar: 4.9 } },
      { id: 32, name: 'Tangerine', family: 'Rutaceae', order: 'Sapindales', genus: 'Citrus', nutritions: { carbohydrates: 13.3, protein: 0.8, fat: 0.3, calories: 53, sugar: 10.6 } },
      { id: 33, name: 'Tomato', family: 'Solanaceae', order: 'Solanales', genus: 'Solanum', nutritions: { carbohydrates: 3.9, protein: 0.9, fat: 0.2, calories: 18, sugar: 2.6 } },
      { id: 34, name: 'Watermelon', family: 'Cucurbitaceae', order: 'Cucurbitales', genus: 'Citrullus', nutritions: { carbohydrates: 8.1, protein: 0.6, fat: 0.2, calories: 30, sugar: 6.2 } }
    ];
  };

  // Function to categorize fruits based on their name
  const categorizeFruit = (name) => {
    const fruitName = name.toLowerCase();
    if (['strawberry', 'blueberry', 'blackberry', 'raspberry', 'cranberry', 'lingonberry', 'gooseberry'].some(berry => fruitName.includes(berry))) {
      return 'berries';
    } else if (['mango', 'pineapple', 'banana', 'papaya', 'guava', 'passion fruit', 'coconut', 'durian', 'lychee'].some(tropical => fruitName.includes(tropical))) {
      return 'tropical';
    } else if (['orange', 'lemon', 'lime', 'grapefruit', 'tangerine'].some(citrus => fruitName.includes(citrus))) {
      return 'citrus';
    } else if (['apple', 'pear', 'cherry', 'plum', 'peach', 'apricot', 'grape', 'fig', 'persimmon'].some(orchard => fruitName.includes(orchard))) {
      return 'orchard';
    } else if (['melon', 'watermelon', 'kiwi', 'avocado', 'tomato'].some(other => fruitName.includes(other))) {
      return 'other';
    }
    return 'other';
  };

  // Function to generate a price based on fruit name (for demo purposes)
  const generatePrice = (name) => {
    const prices = {
      'strawberry': 4.99, 'blueberry': 5.49, 'mango': 3.99, 'pineapple': 6.99,
      'apple': 2.49, 'orange': 3.29, 'banana': 1.99, 'grape': 4.29,
      'avocado': 2.99, 'kiwi': 3.49, 'lemon': 1.49, 'lime': 1.79,
      'cherry': 7.99, 'peach': 3.79, 'pear': 2.89, 'plum': 4.19,
      'coconut': 4.99, 'papaya': 5.29, 'guava': 6.49, 'lychee': 8.99,
      'blackberry': 6.29, 'raspberry': 5.79, 'cranberry': 4.49,
      'grapefruit': 2.99, 'tangerine': 3.19, 'watermelon': 8.99,
      'melon': 5.99, 'fig': 7.49, 'persimmon': 6.79, 'apricot': 4.89
    };
    const fruitName = name.toLowerCase();
    for (const [key, price] of Object.entries(prices)) {
      if (fruitName.includes(key)) return price;
    }
    return Math.round((Math.random() * 5 + 2) * 100) / 100; // Random price between $2-7
  };

  // Function to generate placeholder image
  const generateImage = (name) => {
    const colors = {
      'strawberry': 'ff6b81', 'blueberry': '54a0ff', 'mango': 'feca57',
      'pineapple': 'f39c12', 'apple': 'c83349', 'orange': 'ff9f43',
      'banana': 'feca57', 'grape': '5f27cd', 'avocado': '2d3436',
      'kiwi': '00b894', 'lemon': 'fdcb6e', 'lime': '55a3ff',
      'cherry': 'e84393', 'peach': 'fd79a8', 'pear': 'a29bfe',
      'plum': '6c5ce7', 'coconut': '8d5524', 'papaya': 'ff7675',
      'guava': 'fd79a8', 'lychee': 'fab1a0', 'blackberry': '2d3436',
      'raspberry': 'e84393', 'cranberry': 'd63031', 'grapefruit': 'ff9f43',
      'tangerine': 'e17055', 'watermelon': '00b894', 'melon': 'fdcb6e',
      'fig': '6c5ce7', 'persimmon': 'e17055', 'apricot': 'fd79a8',
      'tomato': 'e17055', 'passion': '6c5ce7', 'durian': '8d5524',
      'lingonberry': 'd63031', 'gooseberry': '00b894'
    };
    const fruitName = name.toLowerCase();
    let color = '48d1cc'; // Default teal color
    
    for (const [key, colorCode] of Object.entries(colors)) {
      if (fruitName.includes(key)) {
        color = colorCode;
        break;
      }
    }
    
    return `https://placehold.co/300x300/${color}/ffffff?text=${encodeURIComponent(name)}`;
  };

  // Fetch fruits from API
  useEffect(() => {
    const fetchFruits = async () => {
      try {
        setLoading(true);
        
        // Try multiple API endpoints with CORS proxy
        const apiEndpoints = [
          'https://corsproxy.io/?https://www.fruityvice.com/api/fruit/all',
          'https://api.allorigins.win/get?url=https://www.fruityvice.com/api/fruit/all',
          'https://cors-anywhere.herokuapp.com/https://www.fruityvice.com/api/fruit/all'
        ];
        
        let data = null;
        let lastError = null;
        
        for (const endpoint of apiEndpoints) {
          try {
            const response = await fetch(endpoint);
            if (!response.ok) {
              throw new Error(`HTTP ${response.status}`);
            }
            
            let result = await response.json();
            
            // Handle different proxy response formats
            if (result.contents) {
              // allorigins format
              result = JSON.parse(result.contents);
            }
            
            data = result;
            break;
          } catch (err) {
            lastError = err;
            continue;
          }
        }
        
        if (!data) {
          // Fallback to mock data if all APIs fail
          console.warn('API fetch failed, using fallback data:', lastError);
          data = getFallbackFruitData();
        }
        
        // Transform API data to match our component structure
        const transformedFruits = data.map((fruit, index) => ({
          id: fruit.id || index + 1,
          name: fruit.name,
          price: generatePrice(fruit.name),
          category: categorizeFruit(fruit.name),
          image: generateImage(fruit.name),
          description: `Fresh ${fruit.name.toLowerCase()} packed with vitamins and nutrients. ${fruit.nutritions ? `Contains ${fruit.nutritions.carbohydrates}g carbs, ${fruit.nutritions.protein}g protein per 100g.` : ''}`,
          rating: Math.round((Math.random() * 1.5 + 3.5) * 10) / 10, // Random rating between 3.5-5.0
          nutritions: fruit.nutritions
        }));
        
        setFruits(transformedFruits);
        setError(null);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching fruits:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchFruits();
  }, []);

  const categories = [
    { id: 'all', name: 'All Fruits' },
    { id: 'berries', name: 'Berries' },
    { id: 'tropical', name: 'Tropical' },
    { id: 'citrus', name: 'Citrus' },
    { id: 'orchard', name: 'Orchard' },
    { id: 'other', name: 'Other' }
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

  const handleCheckout = () => {
    const order = {
      id: Date.now(),
      items: [...cart],
      total: getTotalPrice(),
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString(),
      itemCount: cart.reduce((total, item) => total + item.quantity, 0)
    };
    
    setOrderDetails(order);
    setShowCheckout(true);
    setCart([]); // Clear cart after checkout
  };

  const closeCheckout = () => {
    setShowCheckout(false);
    setOrderDetails(null);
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

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-yellow-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-xl text-gray-600">Loading fresh fruits...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-yellow-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Oops! Something went wrong</h2>
          <p className="text-gray-600 mb-4">Error: {error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition duration-300"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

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
            <button 
              onClick={handleCheckout}
              className="w-full mt-6 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition duration-300"
            >
              Checkout
            </button>
          </div>
        </div>
      )}

      {/* Checkout Success Modal */}
      {showCheckout && orderDetails && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-screen overflow-y-auto">
            {/* Header */}
            <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-t-2xl">
              <div className="text-center">
                <div className="text-6xl mb-4">🎉</div>
                <h2 className="text-2xl font-bold mb-2">Order Confirmed!</h2>
                <p className="text-green-100">Thank you for your purchase</p>
              </div>
            </div>

            {/* Order Details */}
            <div className="p-6">
              <div className="bg-gray-50 rounded-xl p-4 mb-6">
                <h3 className="font-semibold text-gray-800 mb-2">Order Details</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Order #:</span>
                    <span className="font-medium">#{orderDetails.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date:</span>
                    <span className="font-medium">{orderDetails.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Time:</span>
                    <span className="font-medium">{orderDetails.time}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Items:</span>
                    <span className="font-medium">{orderDetails.itemCount} items</span>
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-800 mb-3">Your Items</h3>
                <div className="space-y-3 max-h-48 overflow-y-auto">
                  {orderDetails.items.map(item => (
                    <div key={item.id} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div>
                          <h4 className="font-medium text-gray-800">{item.name}</h4>
                          <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-gray-800">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                        <p className="text-sm text-gray-500">
                          ${item.price.toFixed(2)} each
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Total */}
              <div className="border-t pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-xl font-semibold text-gray-800">Total</span>
                  <span className="text-2xl font-bold text-green-600">${orderDetails.total}</span>
                </div>
              </div>

              {/* Delivery Info */}
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
                <div className="flex items-start space-x-3">
                  <svg className="w-6 h-6 text-blue-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                  <div>
                    <h4 className="font-semibold text-blue-800 mb-1">Delivery Information</h4>
                    <p className="text-sm text-blue-700">
                      Your fresh fruits will be delivered within 24-48 hours. 
                      You'll receive a tracking email shortly.
                    </p>
                    <p className="text-sm text-blue-700 mt-2 font-medium">
                      📦 Free delivery on orders over $50!
                    </p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                <button
                  onClick={closeCheckout}
                  className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-green-700 transition duration-300"
                >
                  Continue Shopping
                </button>
                <button
                  onClick={() => window.print()}
                  className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-lg font-semibold hover:bg-gray-200 transition duration-300 flex items-center justify-center space-x-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2z" />
                  </svg>
                  <span>Print Receipt</span>
                </button>
              </div>
            </div>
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