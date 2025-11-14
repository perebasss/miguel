export default function CartModal({ onClose, items = [], onChangeQty, onRemove }) {
  return (
    <div className="modal">
      <div className="box">
        <h3>Seu carrinho (simulado)</h3>

        {!items?.length ? (
          <div className="small">Carrinho vazio</div>
        ) : (
          items.map(it => (
            <div
              key={it.id}
              style={{
                display: 'flex',
                gap: 10,
                alignItems: 'center',
                marginBottom: 8,
              }}
            >
              <img
                src={it.image || 'https://via.placeholder.com/80'}
                alt={it.title || 'Produto'}
                style={{
                  width: 64,
                  height: 64,
                  objectFit: 'cover',
                  borderRadius: 8,
                }}
              />

              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600 }}>{it.title}</div>
                <div className="small">R$ {it.price?.toFixed(2) || '0.00'}</div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <button
                  onClick={() => onChangeQty?.(it.id, -1)}
                  className="small"
                >
                  -
                </button>
                <div>{it.qty}</div>
                <button
                  onClick={() => onChangeQty?.(it.id, 1)}
                  className="small"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => onRemove?.(it.id)}
                style={{ color: 'crimson' }}
                className="small"
              >
                Remover
              </button>
            </div>
          ))
        )}

        <div
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: 8,
            marginTop: 10,
          }}
        >
          <button className="link" onClick={onClose}>
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
