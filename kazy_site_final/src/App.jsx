import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';
import LoginModal from './components/LoginModal';
import CartModal from './components/CartModal';

export default function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [user, setUser] = useState(null);
  const [cartItems, setCartItems] = useState([]);

  function addToCart(item) {
    setCartItems(prev => {
      const found = prev.find(p => p.id === item.id);
      if (found) {
        return prev.map(p =>
          p.id === item.id ? { ...p, qty: p.qty + 1 } : p
        );
      } else {
        return [...prev, { ...item, qty: 1 }];
      }
    });
    setShowCart(true);
  }

  function removeFromCart(id) {
    setCartItems(prev => prev.filter(p => p.id !== id));
  }

  function changeQty(id, delta) {
    setCartItems(prev =>
      prev.map(p =>
        p.id === id ? { ...p, qty: Math.max(1, p.qty + delta) } : p
      )
    );
  }

  return (
    <div className="container">
      <Navbar
        onLogin={() => setShowLogin(true)}
        user={user}
        cartCount={cartItems.reduce((s, i) => s + i.qty, 0)}
        onOpenCart={() => setShowCart(true)}
      />

      <Hero />

      <div className="grid">
        <main>
          <ProductGrid onAddToCart={addToCart} />
        </main>

        <aside className="aside">
          <h4>Resumo do pedido</h4>
          {cartItems.length === 0 ? (
            <div className="small">Nenhum item no carrinho.</div>
          ) : (
            cartItems.map(it => (
              <div className="cart-item" key={it.id}>
                <img src={it.image} alt={it.title} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600 }}>{it.title}</div>
                  <div className="small">
                    R$ {it.price?.toFixed(2) || '0.00'}
                  </div>
                  <div
                    style={{
                      marginTop: 6,
                      display: 'flex',
                      gap: 6,
                      alignItems: 'center',
                    }}
                  >
                    <button
                      onClick={() => changeQty(it.id, -1)}
                      className="small"
                    >
                      -
                    </button>
                    <div>{it.qty}</div>
                    <button
                      onClick={() => changeQty(it.id, 1)}
                      className="small"
                    >
                      +
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => removeFromCart(it.id)}
                  className="small"
                  style={{ color: 'crimson' }}
                >
                  Remover
                </button>
              </div>
            ))
          )}

          <div style={{ marginTop: 12 }} className="small">
            Total:{' '}
            <strong>
              R${' '}
              {cartItems
                .reduce((s, i) => s + i.price * i.qty, 0)
                .toFixed(2)}
            </strong>
          </div>

          <div style={{ marginTop: 10 }}>
            <button
              type="button"
              className="btn"
              disabled={cartItems.length === 0}
              onClick={() => alert('Checkout simulado — sem persistência')}
            >
              Finalizar
            </button>
          </div>
        </aside>
      </div>

      <Footer />

      {showLogin && (
        <LoginModal
          onClose={() => setShowLogin(false)}
          onLogin={u => {
            setUser(u);
            setShowLogin(false);
          }}
        />
      )}

      {showCart && (
        <CartModal
          onClose={() => setShowCart(false)}
          items={cartItems}
          onChangeQty={changeQty}
          onRemove={removeFromCart}
        />
      )}
    </div>
  );
}