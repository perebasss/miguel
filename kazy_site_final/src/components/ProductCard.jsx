export default function ProductCard({ title, price, image, onAdd }) {
  return (
    <div className="card">
      <img
        src={image || "/camisa_rosa.png"}
        alt={title || "Camisa"}
      />
      <div className="title">{title || "Produto"}</div>
      <div className="desc">camiseta rosa</div>
      <div className="row">
        <div style={{ fontWeight: 700 }}>R$ {price?.toFixed(2) || "60,40"}</div>
        <button onClick={onAdd}>Adicionar</button>
      </div>
    </div>
  );
}


