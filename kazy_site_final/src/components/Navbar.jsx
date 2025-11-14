import React from 'react';

export default function Navbar({ onLogin, user, cartCount, onOpenCart }) {
  return (
    <header className="header">
      <div className="brand">
        <div className="logo">
          <img
            src="/public/logo.png"
            alt="KAZY"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        </div>

        <div>
          <div style={{ fontWeight: 700, fontSize: 20 }}>KAZY</div>
          <div className="small">Moda urbana</div>
        </div>
      </div>

      <div
        style={{ flex: 1, display: 'flex', justifyContent: 'center' }}
        className="search"
      >
        <input placeholder="Buscar produtos..." />
      </div>

      <div className="nav-actions">
        {user ? (
          <div className="small">Olá, {user.name}</div>
        ) : (
          <button className="link" onClick={onLogin}>
            Entrar
          </button>
        )}

        <button className="btn" onClick={onOpenCart}>
          Carrinho ({cartCount})
        </button>
      </div>
    </header>
  );
}
