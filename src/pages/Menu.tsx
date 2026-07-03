import React, { useState, useMemo, useEffect } from 'react';
import { menuItems, filterCategories, specialities, type MenuItem } from './MenuData';
import SectionTitle from '../components/SectionTitle/SectionTitle';
import Button from '../components/Button/Button';
import styles from './Menu.module.css';

interface CartItem extends MenuItem {
  quantity: number;
}

const Menu: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'signature' | 'full'>('signature');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  // Prevent scroll when cart is open
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isCartOpen]);

  const signatureDishes = useMemo(() => menuItems.filter(item => item.isSignature).slice(0, 8), []);
  
  const filteredMenu = useMemo(() => {
    return menuItems.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'All' || item.categories.includes(activeCategory);
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  const cartTotal = useMemo(() => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }, [cart]);

  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleAddToCart = (dish: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === dish.id);
      if (existing) {
        return prev.map(item => item.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...dish, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (dishId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === dishId) {
        return { ...item, quantity: Math.max(0, item.quantity + delta) };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const renderFoodCard = (dish: MenuItem) => {
    const cartItem = cart.find(c => c.id === dish.id);
    const quantity = cartItem?.quantity || 0;

    return (
      <div key={dish.id} className={styles.foodCard}>
        <div className={styles.cardImageWrapper}>
          <img src={dish.image} alt={dish.name} className={styles.cardImage} loading="lazy" />
        </div>
        <div className={styles.cardContent}>
          <h3 className={styles.cardTitle}>{dish.name}</h3>
          <p className={styles.cardDescription}>{dish.description}</p>
          <div className={styles.cardFooter}>
            <span className={styles.cardPrice}>₹{dish.price}</span>
            {quantity === 0 ? (
              <Button variant="secondary" onClick={() => handleAddToCart(dish)} style={{ padding: '0.4rem 1rem' }}>
                Add to Cart
              </Button>
            ) : (
              <div className={styles.quantitySelector}>
                <button className={styles.qtyBtn} onClick={() => handleUpdateQuantity(dish.id, -1)}>-</button>
                <span className={styles.qtyVal}>{quantity}</span>
                <button className={styles.qtyBtn} onClick={() => handleUpdateQuantity(dish.id, 1)}>+</button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className={`container ${styles.menuPage}`}>
      
      {/* Floating Cart Button */}
      <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 999 }}>
        <Button onClick={() => setIsCartOpen(true)} style={{ borderRadius: '50px', padding: '1rem', boxShadow: 'var(--shadow-soft)' }}>
          Cart ({cartItemCount}) - ₹{cartTotal}
        </Button>
      </div>

      <header className={styles.pageHeader}>
        <h1 className={styles.mainTitle}>Our Menu</h1>
        <div className={styles.divider}></div>
      </header>

      {/* Tabs Navigation */}
      <div className={styles.tabsContainer}>
        <button 
          className={`${styles.tabMainBtn} ${activeTab === 'signature' ? styles.activeTab : ''}`}
          onClick={() => setActiveTab('signature')}
        >
          Signature Dishes
        </button>
        <button 
          className={`${styles.tabMainBtn} ${activeTab === 'full' ? styles.activeTab : ''}`}
          onClick={() => setActiveTab('full')}
        >
          Full Menu
        </button>
      </div>

      {/* TAB 1: Signature Dishes */}
      {activeTab === 'signature' && (
        <div className={styles.fadeEnter}>
          <section className={styles.section}>
            <SectionTitle 
              title="Our Signature Dishes" 
              subtitle="Experience the authentic flavours that have made Hotel Shanmuga Bhavaan a favourite destination for traditional South Indian vegetarian cuisine."
            />
            <div className={styles.menuGrid}>
              {signatureDishes.map(dish => renderFoodCard(dish))}
            </div>
          </section>

          <section className={styles.section}>
            <SectionTitle 
              title="Our Specialities" 
              subtitle="Curated traditional delicacies prepared fresh daily."
            />
            <div className={styles.specialitiesGrid}>
              {specialities.map(spec => (
                <div key={spec.id} className={styles.specialityCard}>
                  <img src={spec.image} alt={spec.title} className={styles.specialityImage} loading="lazy" />
                  <div className={styles.specialityOverlay}>
                    <h3 className={styles.specialityTitle}>{spec.title}</h3>
                    <p className={styles.specialityDesc}>{spec.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: Full Menu */}
      {activeTab === 'full' && (
        <div className={styles.fadeEnter}>
          <section className={styles.section}>
            <div className={styles.featuredHeader}>
              <input 
                type="text" 
                placeholder="Search for a dish..." 
                className={styles.searchBar}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <div className={styles.categoryTabs}>
                {filterCategories.map(cat => (
                  <button 
                    key={cat} 
                    className={`${styles.tabBtn} ${activeCategory === cat ? styles.active : ''}`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.menuGrid}>
              {filteredMenu.length > 0 ? (
                filteredMenu.map(dish => renderFoodCard(dish))
              ) : (
                <p className={styles.noResults}>
                  No dishes found matching your search or criteria.
                </p>
              )}
            </div>
          </section>
        </div>
      )}

      {/* Cart Sidebar */}
      <div className={`${styles.cartOverlay} ${isCartOpen ? styles.open : ''}`} onClick={() => setIsCartOpen(false)}></div>
      <div className={`${styles.cartSidebar} ${isCartOpen ? styles.open : ''}`}>
        <div className={styles.cartHeader}>
          <h3>Your Order</h3>
          <button className={styles.closeCartBtn} onClick={() => setIsCartOpen(false)}>×</button>
        </div>
        <div className={styles.cartItems}>
          {cart.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--color-secondary-text)', marginTop: '2rem' }}>Your cart is empty</p>
          ) : (
            cart.map(item => (
              <div key={item.id} className={styles.cartItem}>
                <img src={item.image} alt={item.name} className={styles.cartItemImg} />
                <div className={styles.cartItemDetails}>
                  <h4 className={styles.cartItemTitle}>{item.name}</h4>
                  <div className={styles.cartItemPrice}>₹{item.price} x {item.quantity}</div>
                </div>
                <div className={styles.quantitySelector}>
                  <button className={styles.qtyBtn} onClick={() => handleUpdateQuantity(item.id, -1)}>-</button>
                  <span className={styles.qtyVal}>{item.quantity}</span>
                  <button className={styles.qtyBtn} onClick={() => handleUpdateQuantity(item.id, 1)}>+</button>
                </div>
              </div>
            ))
          )}
        </div>
        {cart.length > 0 && (
          <div className={styles.cartFooter}>
            <div className={styles.cartTotal}>
              <span>Total</span>
              <span>₹{cartTotal}</span>
            </div>
            <Button className={styles.checkoutBtn} onClick={() => alert('Checkout flow not implemented in this task.')}>
              Proceed to Checkout
            </Button>
          </div>
        )}
      </div>

    </div>
  );
};

export default Menu;
