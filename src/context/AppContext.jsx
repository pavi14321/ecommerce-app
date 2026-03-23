import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  // User authentication state
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  
  // Products state (will be managed by admin)
  const [products, setProducts] = useState([
    {
      id: 1,
      name: 'Premium Wireless Headphones',
      category: 'Electronics',
      collection: 'Featured',
      price: 299.99,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
      description: 'High-quality wireless headphones with noise cancellation',
      rating: 4.5,
      reviews: 234
    },
    {
      id: 2,
      name: 'Smart Watch Pro',
      category: 'Electronics',
      collection: 'New Arrivals',
      price: 399.99,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop',
      description: 'Advanced fitness tracking and health monitoring',
      rating: 4.7,
      reviews: 456
    },
    {
      id: 3,
      name: 'Designer Leather Bag',
      category: 'Fashion',
      collection: 'Luxury',
      price: 599.99,
      image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500&h=500&fit=crop',
      description: 'Handcrafted genuine leather bag',
      rating: 4.8,
      reviews: 189
    },
    {
      id: 4,
      name: 'Professional Camera',
      category: 'Electronics',
      collection: 'Featured',
      price: 1299.99,
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&h=500&fit=crop',
      description: '24MP mirrorless camera with 4K video',
      rating: 4.9,
      reviews: 312
    },
    {
      id: 5,
      name: 'Running Shoes Elite',
      category: 'Sports',
      collection: 'New Arrivals',
      price: 159.99,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop',
      description: 'Professional running shoes with advanced cushioning',
      rating: 4.6,
      reviews: 567
    },
    {
      id: 6,
      name: 'Organic Skincare Set',
      category: 'Beauty',
      collection: 'Best Sellers',
      price: 89.99,
      image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500&h=500&fit=crop',
      description: 'Natural and organic skincare products',
      rating: 4.4,
      reviews: 423
    },
  ]);
  
  // Categories and Collections
  const [categories, setCategories] = useState([
    'Electronics',
    'Fashion',
    'Sports',
    'Beauty',
    'Home & Kitchen',
    'Books'
  ]);
  
  const [collections, setCollections] = useState([
    'Featured',
    'New Arrivals',
    'Best Sellers',
    'Luxury',
    'Sale'
  ]);
  
  // Shopping cart
  const [cart, setCart] = useState([]);
  
  // Load user from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setUser(userData);
      setIsAdmin(userData.isAdmin || false);
    }
  }, []);
  
  // Auth functions
  const login = (email, password, isAdminLogin = false) => {
    // Mock login - replace with Cognito later
    if (isAdminLogin && email === 'admin@store.com' && password === 'admin123') {
      const adminUser = { email, isAdmin: true, name: 'Admin User' };
      setUser(adminUser);
      setIsAdmin(true);
      localStorage.setItem('user', JSON.stringify(adminUser));
      return { success: true, isAdmin: true };
    } else if (!isAdminLogin) {
      const normalUser = { email, isAdmin: false, name: email.split('@')[0] };
      setUser(normalUser);
      setIsAdmin(false);
      localStorage.setItem('user', JSON.stringify(normalUser));
      return { success: true, isAdmin: false };
    }
    return { success: false, message: 'Invalid credentials' };
  };
  
  const signup = (email, password) => {
    // Mock signup - replace with Cognito later
    const newUser = { email, isAdmin: false, name: email.split('@')[0] };
    setUser(newUser);
    setIsAdmin(false);
    localStorage.setItem('user', JSON.stringify(newUser));
    return { success: true };
  };
  
  const logout = () => {
    setUser(null);
    setIsAdmin(false);
    localStorage.removeItem('user');
  };
  
  // Product management (Admin)
  const addProduct = (product) => {
    const newProduct = {
      ...product,
      id: products.length + 1,
      rating: 0,
      reviews: 0
    };
    setProducts([...products, newProduct]);
  };
  
  const updateProduct = (id, updatedProduct) => {
    setProducts(products.map(p => p.id === id ? { ...p, ...updatedProduct } : p));
  };
  
  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };
  
  // Category management
  const addCategory = (category) => {
    if (!categories.includes(category)) {
      setCategories([...categories, category]);
    }
  };
  
  const deleteCategory = (category) => {
    setCategories(categories.filter(c => c !== category));
  };
  
  // Collection management
  const addCollection = (collection) => {
    if (!collections.includes(collection)) {
      setCollections([...collections, collection]);
    }
  };
  
  const deleteCollection = (collection) => {
    setCollections(collections.filter(c => c !== collection));
  };
  
  // Cart management
  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };
  
  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };
  
  const updateCartQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCart(cart.map(item =>
        item.id === productId ? { ...item, quantity } : item
      ));
    }
  };
  
  const clearCart = () => {
    setCart([]);
  };
  
  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  
  const value = {
    user,
    isAdmin,
    login,
    signup,
    logout,
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    categories,
    addCategory,
    deleteCategory,
    collections,
    addCollection,
    deleteCollection,
    cart,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    cartTotal,
    cartItemsCount
  };
  
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
