import React, { useState } from 'react'
import './App.css'

// Dynamic product catalog data using reliable cloud assets
const PRODUCT_DATA = [
  {
    id: 1,
    title: "Apple iPhone 15 Pro (128 GB) - Natural Titanium",
    price: 999.00,
    rating: 5,
   image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600",
    category: "Electronics"
  },
  {
    id: 2, 
    title: "Sony WH-1000XM4 Wireless Noise Canceling Overhead Headphones",
    price: 348.00,
    rating: 4,
   image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600",
    category: "Electronics"
  },
  {
    id: 3,
    title: "SAMSUNG Galaxy 34-Inch Ultra-Wide Monitor 144Hz",
    price: 449.99,
    rating: 4,
   image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600",
    category: "Computers"
  },
  {
    id: 4,
    title: "Anker USB C Charger, 735 Charger (GaNPrime 65W)",
    price: 59.99,
    rating: 5,
   image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600",
    category: "Accessories"
  },
  {
    id: 5,
    title: "Logitech G502 HERO High Performance Wired Gaming Mouse",
    price: 48.50,
    rating: 4,
  image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1600",
    category: "Computers"
  },
  {
    id: 6,
    title: "Crucial X9 2TB Portable SSD - Up to 1050MB/s",
    price: 129.99,
    rating: 5,
  image: "https://images.unsplash.com/photo-1591799265444-d66432b91588?w=600",
    category: "Accessories"
  }
];

function App() {
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState("All");

  // Cart operations
  const addToCart = (product) => {
    const existingIndex = cart.findIndex(item => item.id === product.id);
    if (existingIndex >= 0) {
      const newCart = [...cart];
      newCart[existingIndex].quantity += 1;
      setCart(newCart);
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const updateQuantity = (id, amount) => {
    if (amount <= 0) {
      removeFromCart(id);
      return;
    }
    setCart(cart.map(item => item.id === id ? { ...item, quantity: amount } : item));
  };

  // Computations
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

const filteredProducts = PRODUCT_DATA.filter(product => {
  const matchesSearch =
    product.title.toLowerCase().includes(searchQuery.toLowerCase());

  const matchesCategory =
    selectedCategory === "All" ||
    product.category === selectedCategory;

  return matchesSearch && matchesCategory;
});
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-container">
      {/* AMAZON NAVBAR */}
      <header className="navbar-wrapper">
        <div className="navbar-main">
          <div className="nav-left">
            <button className="mobile-hamburger" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <i className="fa-solid fa-bars"></i>
            </button>
            <div className="nav-logo">
              <span>amazon</span><span className="logo-suffix">.clone</span>
            </div>
            <div className="nav-address hide-mobile">
              <i className="fa-solid fa-location-dot"></i>
              <div className="nav-text-stack">
                <span className="text-light">Deliver to</span>
                <span className="text-bold">India</span>
              </div>
            </div>
          </div>

          <div className="nav-search-box">
            <input 
              type="text" 
              placeholder="Search Amazon items..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="search-btn">
              <i className="fa-solid fa-magnifying-glass"></i>
            </button>
          </div>

          <div className={`nav-right ${mobileMenuOpen ? 'show-mobile-nav' : ''}`}>
            <div className="nav-lang hide-mobile">
              <span className="text-bold">EN <i className="fa-solid fa-caret-down"></i></span>
            </div>
            <div className="nav-user">
              <span className="text-light">Hello, Sign in</span>
              <span className="text-bold">Account & Lists</span>
            </div>
            <div className="nav-orders">
              <span className="text-light">Returns</span>
              <span className="text-bold">& Orders</span>
            </div>
          </div>

          <div className="nav-cart">
            <div className="cart-icon-wrapper">
              <i className="fa-solid fa-cart-shopping"></i>
              <span className="cart-count">{totalItems}</span>
            </div>
            <span className="cart-label hide-mobile">Cart</span>
          </div>
        </div>

        <div className="nav-sub-bar">
  <span
    className="sub-link"
    onClick={() => setSelectedCategory("All")}
  >
    All
  </span>

  <span
    className="sub-link"
    onClick={() => setSelectedCategory("Accessories")}
  >
    Best Sellers
  </span>

  <span
    className="sub-link"
    onClick={() => setSelectedCategory("Electronics")}
  >
    Mobiles
  </span>

  <span
    className="sub-link"
    onClick={() => setSelectedCategory("Electronics")}
  >
    Electronics
  </span>

  <span
    className="sub-link"
    onClick={() => alert("Customer Service Demo Page")}
  >
    Customer Service
  </span>

  <span
    className="sub-link"
    onClick={() => setSelectedCategory("Computers")}
  >
    Computers
  </span>
</div>
      </header>

      {/* HERO BANNER SECTION */}
      <div className="hero-section">
      <img
  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1600"
  alt="Shopping Banner"
  className="hero-banner-img"
/>
        <div className="hero-gradient-overlay"></div>
      </div>

      {/* CORE WRAPPER LAYOUT */}
      <main className="main-content-layout">
        
        {/* PRODUCT DISPLAY CATALOG GRID */}
        <section className="catalog-grid-section">
          <h2>Trending Offers & Products</h2>
          <div className="products-grid">
            {filteredProducts.length > 0 ? (
              filteredProducts.map(product => (
                <div key={product.id} className="product-card">
                  <span className="sponsored-tag">Sponsored</span>
                  <div className="product-img-holder">
                    <img src={product.image} alt={product.title} />
                  </div>
                  <div className="product-details">
                    <h3 className="product-title">{product.title}</h3>
                    <div className="product-stars">
                      {Array(product.rating).fill().map((_, i) => <span key={i}>★</span>)}
                      {Array(5 - product.rating).fill().map((_, i) => <span key={i} className="empty-star">★</span>)}
                    </div>
                    <div className="product-price">
                      <span className="currency">$</span>
                      <span className="amount-whole">{Math.floor(product.price)}</span>
                      <span className="amount-fraction">{(product.price % 1).toFixed(2).substring(2)}</span>
                    </div>
                  </div>
                  <button className="add-to-cart-btn" onClick={() => addToCart(product)}>
                    Add to Cart
                  </button>
                </div>
              ))
            ) : (
              <p className="no-results-msg">No products match your search query.</p>
            )}
          </div>
        </section>

        {/* SIDE BAR ACTIVE BASKET OVERVIEW */}
        <aside className="cart-sidebar-section">
          <div className="summary-box">
            <h3>Subtotal ({totalItems} items):</h3>
            <div className="summary-price">${totalPrice.toFixed(2)}</div>
            <div className="gift-tag">
              <input type="checkbox" id="gift-check" />
              <label htmlFor="gift-check">This order contains a gift</label>
            </div>
            <button className="checkout-btn" onClick={() => { if (totalItems > 0) alert('Proceeding to mock checkout verification frame.'); }}>
              Proceed to Checkout
            </button>
          </div>

          <div className="basket-items-list">
            <h3>Shopping Cart Details</h3>
            {cart.length === 0 ? (
              <p className="empty-cart-text">Your basket container is empty.</p>
            ) : (
              cart.map(item => (
                <div key={item.id} className="basket-row-item">
                  <img src={item.image} alt={item.title} className="basket-item-thumb" />
                  <div className="basket-item-info">
                    <h4>{item.title}</h4>
                    <div className="basket-price">${(item.price * item.quantity).toFixed(2)}</div>
                    <div className="quantity-modifiers">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                      <button className="delete-item-link" onClick={() => removeFromCart(item.id)}>Remove</button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </aside>

      </main>

      {/* FOOTER */}
      <footer className="footer-wrapper">
        <button className="back-to-top-btn" onClick={scrollToTop}>
          Back to top
        </button>
        <div className="footer-links-grid">
          <div className="footer-col">
            <h4>Get to Know Us</h4>
            <ul><li>Careers</li><li>About Amazon</li><li>Investor Relations</li></ul>
          </div>
          <div className="footer-col">
            <h4>Make Money with Us</h4>
            <ul>
  <li onClick={() => window.open("https://sell.amazon.in", "_blank")}>
    Sell on Amazon
  </li>

  <li onClick={() => window.open("https://affiliate-program.amazon.in", "_blank")}>
    Become an Affiliate
  </li>

  <li onClick={() => window.open("https://advertising.amazon.com", "_blank")}>
    Advertise Products
  </li>
</ul>
          </div>
          <div className="footer-col">
            <h4>Amazon Payment</h4>
           <ul>
  <li onClick={() => alert("Amazon Business Card Page")}>
    Amazon Business Card
  </li>

  <li onClick={() => alert("Shop with Points Page")}>
    Shop with Points
  </li>

  <li onClick={() => alert("Reload Balance Page")}>
    Reload Balance
  </li>
</ul>
          </div>
          <div className="footer-col">
            <h4>Let Us Help You</h4>
            <ul>
  <li onClick={() => alert("Your Account")}>
    Your Account
  </li>

  <li onClick={() => alert("Your Orders")}>
    Your Orders
  </li>

  <li onClick={() => alert("Shipping Policies")}>
    Shipping Policies
  </li>
</ul>
          </div>
        </div>
        <div className="footer-copyright">
          <div className="footer-logo">amazon<span>.clone</span></div>
          <p>&copy; {new Date().getFullYear()} Amazon Clone Project. Designed for Collegiate Engineering Major Submission Portfolio.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;