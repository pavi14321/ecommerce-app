import { useState } from 'react';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import { ChevronRight, TrendingUp, Sparkles, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const { products, collections, categories } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedCollection, setSelectedCollection] = useState('All');
  
  // Filter products
  const filteredProducts = products.filter(product => {
    const categoryMatch = selectedCategory === 'All' || product.category === selectedCategory;
    const collectionMatch = selectedCollection === 'All' || product.collection === selectedCollection;
    return categoryMatch && collectionMatch;
  });
  
  // Get featured products
  const featuredProducts = products.filter(p => p.collection === 'Featured').slice(0, 3);
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl transform translate-x-1/2 translate-y-1/2" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-slide-up">
              <div className="inline-flex items-center space-x-2 bg-white bg-opacity-20 px-4 py-2 rounded-full backdrop-blur-sm">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-medium">New Season Collection</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-display font-bold leading-tight">
                Discover Your Style
              </h1>
              
              <p className="text-xl text-white text-opacity-90">
                Premium products curated just for you. Shop the latest trends and timeless classics.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link to="#products" className="btn-secondary">
                  Shop Now
                </Link>
                <Link to="#collections" className="btn-outline border-white text-white hover:bg-white hover:text-primary-600">
                  Browse Collections
                </Link>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white border-opacity-20">
                <div>
                  <div className="text-3xl font-bold">{products.length}+</div>
                  <div className="text-sm text-white text-opacity-80">Products</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">50K+</div>
                  <div className="text-sm text-white text-opacity-80">Customers</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">4.8</div>
                  <div className="text-sm text-white text-opacity-80">Rating</div>
                </div>
              </div>
            </div>
            
            {/* Hero Image Grid */}
            <div className="hidden md:grid grid-cols-2 gap-4 animate-fade-in">
              {featuredProducts.map((product, index) => (
                <div
                  key={product.id}
                  className={`${index === 0 ? 'col-span-2' : ''} rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* Collections Section */}
      <section id="collections" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-display font-bold text-dark-500 mb-2">
                Shop by Collection
              </h2>
              <p className="text-gray-600">Curated selections for every occasion</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <button
              onClick={() => setSelectedCollection('All')}
              className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                selectedCollection === 'All'
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-200 hover:border-primary-300'
              }`}
            >
              <div className="text-center">
                <div className="text-2xl mb-2">✨</div>
                <div className="font-medium">All</div>
              </div>
            </button>
            
            {collections.map((collection) => (
              <button
                key={collection}
                onClick={() => setSelectedCollection(collection)}
                className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                  selectedCollection === collection
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:border-primary-300'
                }`}
              >
                <div className="text-center">
                  <div className="text-2xl mb-2">
                    {collection === 'Featured' && '⭐'}
                    {collection === 'New Arrivals' && '🆕'}
                    {collection === 'Best Sellers' && '🔥'}
                    {collection === 'Luxury' && '💎'}
                    {collection === 'Sale' && '🏷️'}
                  </div>
                  <div className="font-medium text-sm">{collection}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
      
      {/* Categories Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-2 mb-6">
            <Tag className="w-5 h-5 text-primary-500" />
            <h3 className="text-xl font-display font-semibold">Categories</h3>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setSelectedCategory('All')}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === 'All'
                  ? 'bg-dark-500 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              All Products
            </button>
            
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-dark-500 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>
      
      {/* Products Grid */}
      <section id="products" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-display font-bold text-dark-500 mb-2">
                {selectedCategory === 'All' && selectedCollection === 'All' 
                  ? 'All Products'
                  : `${selectedCollection !== 'All' ? selectedCollection : ''} ${selectedCategory !== 'All' ? selectedCategory : ''}`
                }
              </h2>
              <p className="text-gray-600">{filteredProducts.length} products found</p>
            </div>
            
            <select className="px-4 py-2 border border-gray-200 rounded-lg focus:border-primary-500 focus:outline-none">
              <option>Sort by: Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest First</option>
              <option>Best Rating</option>
            </select>
          </div>
          
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No products found</h3>
              <p className="text-gray-500">Try adjusting your filters</p>
            </div>
          )}
        </div>
      </section>
      
      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="font-display font-semibold text-xl mb-2">Quality Products</h3>
              <p className="text-gray-600">Curated selection of premium items</p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <ChevronRight className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="font-display font-semibold text-xl mb-2">Fast Shipping</h3>
              <p className="text-gray-600">Free delivery on orders over $50</p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="font-display font-semibold text-xl mb-2">Easy Returns</h3>
              <p className="text-gray-600">30-day hassle-free returns</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
