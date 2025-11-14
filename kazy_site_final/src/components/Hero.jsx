import React from 'react';

export default function Hero() {
  return (
    <section
      className="hero"
      style={{
        backgroundImage: `url('/public/fundo_do_sait.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '40px 80px',
      }}
    >
      <div className="left">
        <h1>KAZY — Estilo que fala por você.</h1>
        <p>
          Roupas urbanas com design minimalista. Qualidade e identidade em cada
          peça.
        </p>
        <div style={{ marginTop: 16 }}>
          <button className="btn">Ver Coleção</button>
        </div>
      </div>

      <div className="right">
        <img
          src="/public/logo_hero.png"
          alt="Hero"
          style={{ maxWidth: '300px', height: 'auto' }}
        />
      </div>
    </section>
  );
}
