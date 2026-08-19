import { useState } from 'react';

const FORUM_CATEGORIES = [
  { id: 'Todos', label: 'Todos los Temas', icon: '💬' },
  { id: 'Producto', label: 'Producto', icon: '🍬' },
  { id: 'Ingredientes', label: 'Ingredientes', icon: '🌿' },
  { id: 'Sabores', label: 'Sabores', icon: '🍓' },
  { id: 'Presentación', label: 'Presentación', icon: '📦' },
  { id: 'Ideas', label: 'Ideas', icon: '💡' },
  { id: 'Encuestas', label: 'Encuestas', icon: '📊' },
  { id: 'Experimentos', label: 'Experimentos', icon: '🧪' },
];

export default function CommunityForum({ comments, onCommentsChange }) {
  const [selectedCat, setSelectedCat] = useState('Todos');
  const [newAuthor, setNewAuthor] = useState('');
  const [newCat, setNewCat] = useState('Producto');
  const [newContent, setNewContent] = useState('');
  const [toastMsg, setToastMsg] = useState('');

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  const handlePost = (e) => {
    e.preventDefault();
    if (!newAuthor.trim() || !newContent.trim()) {
      showToast('⚠️ Completa tu nombre y tu mensaje.');
      return;
    }

    const post = {
      id: `forum-${Date.now()}`,
      targetId: newCat,
      author: newAuthor.trim(),
      content: newContent.trim(),
      date: new Date().toISOString(),
    };

    onCommentsChange([post, ...comments]);
    setNewAuthor('');
    setNewContent('');
    showToast('✅ Tu mensaje ha sido publicado en la comunidad.');
  };

  const filteredComments = comments.filter((c) => {
    if (selectedCat === 'Todos') return true;
    return c.targetId === selectedCat;
  });

  return (
    <div className="page-content">
      <div className="section-header">
        <span className="section-badge">Diálogo & Opiniones</span>
        <h1 className="section-title">Comunidad INMUNOGUMMIS</h1>
        <p className="section-subtitle">
          Un espacio sencillo para conversar con el equipo emprendedor sobre ingredientes, experiencias y dudas del proyecto.
        </p>
      </div>

      {/* ===== CATEGORIES BAR ===== */}
      <div className="forum-categories-row" style={{ justifyContent: 'center', marginBottom: '2.5rem' }}>
        {FORUM_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            className={`forum-cat-btn ${selectedCat === cat.id ? 'active' : ''}`}
            onClick={() => setSelectedCat(cat.id)}
          >
            <span>{cat.icon}</span> {cat.label}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '2rem', alignItems: 'start' }}>
        {/* ===== POSTS LIST ===== */}
        <div>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '1.25rem' }}>
            Mensajes en "{selectedCat}" ({filteredComments.length})
          </h3>

          {filteredComments.length === 0 ? (
            <div className="glass-card" style={{ textAlign: 'center', padding: '2.5rem' }}>
              <span style={{ fontSize: '2rem' }}>💬</span>
              <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                Aún no hay publicaciones en esta categoría. ¡Inicia la conversación!
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {filteredComments.map((item) => (
                <div className="forum-post-card" key={item.id}>
                  <div className="forum-post-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span className="forum-post-author">{item.author}</span>
                      <span
                        style={{
                          fontSize: '0.72rem',
                          background: 'var(--bg-surface-alt)',
                          padding: '0.15rem 0.5rem',
                          borderRadius: 'var(--radius-sm)',
                          color: 'var(--green-dark)',
                          fontWeight: '600',
                        }}
                      >
                        {item.targetId}
                      </span>
                    </div>
                    <span className="forum-post-date">
                      {new Date(item.date).toLocaleDateString('es-PE', {
                        day: 'numeric',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                  <p className="forum-post-content">{item.content}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ===== POST FORM ===== */}
        <div className="glass-card" style={{ position: 'sticky', top: '90px' }}>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>✍️ Publicar un Mensaje</h3>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
            Comparte tu opinión, pregunta o sugerencia con los estudiantes del proyecto.
          </p>

          <form onSubmit={handlePost} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', marginBottom: '0.35rem' }}>
                Tu Nombre *
              </label>
              <input
                type="text"
                placeholder="Ej: Lucía Ramos (Visitante)"
                value={newAuthor}
                onChange={(e) => setNewAuthor(e.target.value)}
                maxLength={50}
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', marginBottom: '0.35rem' }}>
                Tema / Categoría *
              </label>
              <select value={newCat} onChange={(e) => setNewCat(e.target.value)}>
                {FORUM_CATEGORIES.filter((c) => c.id !== 'Todos').map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.icon} {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', marginBottom: '0.35rem' }}>
                Mensaje *
              </label>
              <textarea
                rows={4}
                placeholder="Escribe tu mensaje con respeto y claridad..."
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                maxLength={400}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ marginTop: '0.5rem' }}>
              Publicar Mensaje
            </button>
          </form>
        </div>
      </div>

      {toastMsg && <div className="toast">{toastMsg}</div>}
    </div>
  );
}
