import React, { useState, useEffect } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import './Menu.css';

const Menu = () => {
  const [activeTab, setActiveTab] = useState('');
  const [cart, setCart] = useState({});
  const [menuCategories, setMenuCategories] = useState([]);
  const [menuItems, setMenuItems] = useState({});
  const [loading, setLoading] = useState(true);
  const [errorMSG, setErrorMSG] = useState("");

  useEffect(() => {
    // Listen for real-time updates from 'menuItems' collection
    const itemsUnsubscribe = onSnapshot(collection(db, 'menuItems'), 
      (snapshot) => {
        const itemsMap = {};
        snapshot.docs.forEach(doc => {
          const item = doc.data();
          const cat = item.category || 'Uncategorized';
          if (!itemsMap[cat]) {
            itemsMap[cat] = [];
          }
          itemsMap[cat].push({ id: doc.id, ...item });
        });
        
        const categories = Object.keys(itemsMap).sort();
        setMenuItems(itemsMap);
        setMenuCategories(categories);
        
        if (categories.length > 0 && !activeTab && !categories.includes(activeTab)) {
          setActiveTab(categories[0]);
        }
        
        setLoading(false);
        setErrorMSG("");
      },
      (error) => {
        console.error("Firebase Error:", error);
        setErrorMSG("Failed to load menu. Database not yet configured.");
        setLoading(false);
      }
    );

    // Fallback: if Firebase hangs completely without throwing an error
    const timeoutId = setTimeout(() => {
      setLoading(false);
    }, 4000);

    return () => {
      itemsUnsubscribe();
      clearTimeout(timeoutId);
    };
  }, []);

  // Update active tab if the current one is deleted and not available,
  // or if it's the very first category being loaded.
  useEffect(() => {
    if (menuCategories.length > 0 && (!activeTab || !menuCategories.includes(activeTab))) {
      setActiveTab(menuCategories[0]);
    }
  }, [menuCategories, activeTab]);

  const updateCart = (item, delta) => {
    setCart(prev => {
      const newCart = { ...prev };
      const currentQty = newCart[item.name]?.quantity || 0;
      const newQty = currentQty + delta;

      if (newQty <= 0) {
        delete newCart[item.name];
      } else {
        const priceNum = parseFloat(String(item.price).replace('₹', '')) || 0;
        newCart[item.name] = { ...item, priceNum, quantity: newQty };
      }
      return newCart;
    });
  };

  const getQuantity = (itemName) => cart[itemName]?.quantity || 0;
  const getTotalItems = () => Object.values(cart).reduce((total, item) => total + item.quantity, 0);
  const getTotalPrice = () => Object.values(cart).reduce((total, item) => total + (item.priceNum * item.quantity), 0);

  const placeOrder = () => {
    let message = "Hello Hotel Green Park, I would like to place an order:\n\n";
    Object.values(cart).forEach(item => {
      message += `- ${item.quantity} x ${item.name} (₹${item.priceNum * item.quantity})\n`;
    });
    message += `\n*Total: ₹${getTotalPrice()}*\n\nPlease confirm my order.`;

    const encodedMessage = encodeURIComponent(message);
    const phoneNumber = "6379477295"; // Assuming this is the WhatsApp number
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
  };

  if (loading) {
    return (
      <section id="menu" className="menu-section">
        <div className="container text-center">
          <h2 className="section-title text-white">Loading Menu...</h2>
        </div>
      </section>
    );
  }

  // Fallback if db is completely empty or error
  // If we have items but activeTab isn't set right, we should render them instead of the fallback
  if (menuCategories.length === 0 || errorMSG) {
     return (
        <section id="menu" className="menu-section">
          <div className="container text-center">
            {errorMSG ? (
               <h3 className="section-subtitle" style={{color: '#f87171'}}>{errorMSG}</h3>
            ) : (
               <h3 className="section-subtitle">Menu updating soon...</h3>
            )}
            <h2 className="section-title text-white">Our Menu</h2>
          </div>
        </section>
     );
  }

  // Ensure activeTab is valid before rendering grid, otherwise use first category
  const currentTab = menuCategories.includes(activeTab) ? activeTab : menuCategories[0];

  return (
    <section id="menu" className="menu-section">
      <div className="container">
        <div className="text-center">
          <h3 className="section-subtitle">Discover Our Taste</h3>
          <h2 className="section-title text-white">Our Menu</h2>
        </div>

        <div className="menu-tabs">
          {menuCategories.map((cat) => (
            <button
              key={cat}
              className={`tab-btn ${currentTab === cat ? 'active' : ''}`}
              onClick={() => setActiveTab(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="menu-content fade-in">
          <div className="menu-grid">
            {(menuItems[currentTab] || []).map((item, index) => (
              <div key={item.id || index} className="menu-item">
                <div className="menu-item-header">
                  <h4 className="item-name">{item.name}</h4>
                  <div className="item-dots"></div>
                  <span className="item-price">{String(item.price).startsWith('₹') ? item.price : `₹${item.price}`}</span>
                </div>
                <div className="item-desc-row">
                  <p className="item-desc">{item.desc}</p>
                  <div className="item-actions">
                    {getQuantity(item.name) > 0 ? (
                      <div className="quantity-control">
                        <button onClick={() => updateCart(item, -1)} className="qty-btn">-</button>
                        <span className="qty-count">{getQuantity(item.name)}</span>
                        <button onClick={() => updateCart(item, 1)} className="qty-btn">+</button>
                      </div>
                    ) : (
                      <button onClick={() => updateCart(item, 1)} className="add-btn">Add</button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {getTotalItems() > 0 && (
          <div className="floating-cart">
            <div className="cart-summary">
              <span className="cart-items-count">{getTotalItems()} Item{getTotalItems() > 1 ? 's' : ''}</span>
              <span className="cart-total">Total: ₹{getTotalPrice()}</span>
            </div>
            <button onClick={placeOrder} className="whatsapp-order-btn">
              Order on WhatsApp
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Menu;
