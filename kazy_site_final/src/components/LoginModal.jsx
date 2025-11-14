export default function LoginModal({ onClose, onLogin }) {
  function submit(e) {
    e.preventDefault();
    const f = e.target;
    const name = f.name.value.trim();
    const email = f.email.value.trim();

    if (!name || !email) {
      alert('Preencha nome e email');
      return;
    }

    onLogin({ name, email });
  }

  return (
    <div className="modal" onClick={onClose}>
      <div className="box" onClick={e => e.stopPropagation()}>
        <h3>Entrar (simulado)</h3>

        <form onSubmit={submit}>
          <div className="form-row">
            <input
              name="name"
              placeholder="Nome completo"
              required
            />
          </div>

          <div className="form-row">
            <input
              name="email"
              type="email"
              placeholder="Email"
              required
            />
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              gap: 8,
              marginTop: 10,
            }}
          >
            <button
              type="button"
              className="link"
              onClick={onClose}
            >
              Cancelar
            </button>
            <button className="btn" type="submit">
              Entrar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
