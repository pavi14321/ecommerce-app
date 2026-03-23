import { ShoppingCart, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const { addToCart } = useApp();
  const navigate = useNavigate();
  
  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
  };
  
  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };
  
  return (
    <div 
      onClick={handleCardClick}
      className="card cursor-pointer group"
    >
      {/* Product image */}
      <div className="relative overflow-hidden bg-gray-100 aspect-square">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300" />
        
        {/* Quick add button */}
        <button
          onClick={handleAddToCart}
          className="absolute bottom-4 left-1/2 transform -translate-x-1/2 translate-y-12 group-hover:translate-y-0 bg-white text-dark-500 px-6 py-2 rounded-full font-medium shadow-lg hover:bg-primary-500 hover:text-white transition-all duration-300 flex items-center space-x-2"
        >
          <ShoppingCart className="w-4 h-4" />
          <span>Add to Cart</span>
        </button>
        
        {/* Collection badge */}
        {product.collection && (
          <div className="absolute top-4 left-4 bg-primary-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
            {product.collection}
          </div>
        )}
      </div>
      
      {/* Product info */}
      <div className="p-4">
        <p className="text-sm text-gray-500 mb-1">{product.category}</p>
        <h3 className="font-display font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary-500 transition-colors">
          {product.name}
        </h3>
        
        {/* Rating */}
        <div className="flex items-center space-x-2 mb-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating)
                    ? 'text-yellow-400 fill-yellow-400'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600">({product.reviews})</span>
        </div>
        
        {/* Price */}
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-dark-500">
            ${product.price.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
