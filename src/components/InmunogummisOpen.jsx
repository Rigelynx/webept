import { useState } from 'react';

const CATEGORIES = [
  'Todas',
  'Sabores',
  'Ingredientes',
  'Presentación',
  'Ideas Libres',
  'Textura',
  'Empaque',
];

const STATUS_FILTERS = [
  { id: 'ALL', label: 'Todos los estados' },
  { id: 'IMPLEMENTADA', label: '🟢 Implementadas' },
  { id: 'EVALUACION', label: '🟡 En Evaluación' },
  { id: 'DISCUSION', label: '🔵 En Discusión' },
  { id: 'NUEVA', label: '⚪ Nuevas' },
];

export default function InmunogummisOpen({
  proposals,
  onProposalsChange,
  comments,
  onCommentsChange,
}) {
  const [selectedCat, setSelectedCat] = useState('Todas');
  const [selectedStatus, setSelectedStatus] = useState('ALL');
  const [showModal, setShowModal] = useState(false);
  const [activeProposalModal, setActiveProposalModal] = useState(null);
  const [newCommentText, setNewCommentText] = useState('');
  const [newCommentAuthor, setNewCommentAuthor] = useState('');
  const [toastMsg, setToastMsg] = useState('');

  // New Proposal Form State
  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] = useState('Sabores');
  const [formDesc, setFormDesc] = useState('');
  const [formAuthor, setFormAuthor] = useState('');

  // Local storage for voted proposals to prevent spam double-voting
  const [votedIds, setVotedIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('inmuno-voted-props') || '[]');
    } catch {
      return [];
    }
  });

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  // Dynamic Statistics
  const totalIdeas = proposals.length;
  const underEvaluation = proposals.filter((p) => p.status === 'EVALUACION').length;
  const implementedIdeas = proposals.filter((p) => p.status === 'IMPLEMENTADA').length;
  const totalVotes = proposals.reduce((acc, p) => acc + (p.votes || 0), 0);

  // Voting handler
  const handleVote = (propId) => {
    if (votedIds.includes(propId)) {
      showToast('⚠️ Ya has votado por esta propuesta.');
      return;
    }

    const updated = proposals.map((p) => {
      if (p.id === propId) {
        return { ...p, votes: (p.votes || 0) + 1 };
      }
      return p;
    });

    const newVoted = [...votedIds, propId];
    setVotedIds(newVoted);
    localStorage.setItem('inmuno-voted-props', JSON.stringify(newVoted));
    onProposalsChange(updated);
    showToast('👍 ¡Tu voto ha sido registrado!');
  };

  // Submit Proposal handler
  const handleSubmitProposal = (e) => {
    e.preventDefault();
    if (!formTitle.trim() || !formDesc.trim() || !formAuthor.trim()) {
      showToast('⚠️ Por favor completa todos los campos.');
      return;
    }

    if (formTitle.trim().length < 5) {
      showToast('⚠️ El título debe tener al menos 5 caracteres.');
      return;
    }

    const newProp = {
      id: `prop-${Date.now()}`,
      title: formTitle.trim(),
      category: formCategory,
      description: formDesc.trim(),
      author: formAuthor.trim(),
      date: new Date().toISOString(),
      votes: 1,
      status: 'NUEVA',
    };

    onProposalsChange([newProp, ...proposals]);
    // Auto vote for your own proposal
    const newVoted = [...votedIds, newProp.id];
    setVotedIds(newVoted);
    localStorage.setItem('inmuno-voted-props', JSON.stringify(newVoted));

    setFormTitle('');
    setFormDesc('');
    setFormAuthor('');
    setShowModal(false);
    showToast('🎉 ¡Tu propuesta fue publicada exitosamente!');
  };

  // Submit Comment handler
  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newCommentText.trim() || !newCommentAuthor.trim()) {
      showToast('⚠️ Escribe tu nombre y tu comentario.');
      return;
    }

    const newComment = {
      id: `com-${Date.now()}`,
      targetId: activeProposalModal.id,
      author: newCommentAuthor.trim(),
      content: newCommentText.trim(),
      date: new Date().toISOString(),
    };

    onCommentsChange([...comments, newComment]);
    setNewCommentText('');
    showToast('💬 Comentario publicado.');
  };

  // Filtered Proposals
  const filtered = proposals.filter((p) => {
    const matchCat = selectedCat === 'Todas' || p.category === selectedCat;
    const matchStatus = selectedStatus === 'ALL' || p.status === selectedStatus;
    return matchCat && matchStatus;
  });

  const implementedList = proposals.filter((p) => p.status === 'IMPLEMENTADA');

  const getStatusBadge = (status) => {
    switch (status) {
      case 'IMPLEMENTADA':
        return <span className="status-pill status-IMPLEMENTADA">🟢 Implementada</span>;
      case 'EVALUACION':
        return <span className="status-pill status-EVALUACION">🟡 En Evaluación</span>;
      case 'DISCUSION':
        return <span className="status-pill status-DISCUSION">🔵 En Discusión</span>;
      case 'DESCARTADA':
        return <span className="status-pill status-DESCARTADA">🔴 Descartada</span>;
      default:
        return <span className="status-pill status-NUEVA">⚪ Nueva</span>;
    }
  };

  return (
    <div className="page-content">
      {/* ===== HERO OPEN ===== */}
      <div className="open-hero">
        <span className="section-badge">Innovación Abierta</span>
        <h1 className="section-title">INMUNOGUMMIS OPEN</h1>
        <p className="section-subtitle" style={{ maxWidth: '680px', margin: '0 auto' }}>
          "INMUNOGUMMIS no termina con el producto actual. Queremos escuchar nuevas ideas, opiniones y propuestas para seguir mejorándolo juntos."
        </p>

        <div className="open-process-flow">
          <span className="flow-step">1. Propón</span>
          <span className="flow-arrow">➔</span>
          <span className="flow-step">2. Debate</span>
          <span className="flow-arrow">➔</span>
          <span className="flow-step">3. Vota</span>
          <span className="flow-arrow">➔</span>
          <span className="flow-step">4. Evaluamos</span>
          <span className="flow-arrow">➔</span>
          <span className="flow-step">5. Mejoramos</span>
        </div>

        <button
          className="btn btn-primary"
          style={{ marginTop: '2rem' }}
          onClick={() => setShowModal(true)}
        >
          ✍️ Publicar una Propuesta
        </button>
      </div>

      {/* ===== STATS BAR ===== */}
      <div className="open-stats-grid">
        <div className="open-stat-card">
          <div className="open-stat-num">{totalIdeas}</div>
          <div className="open-stat-label">Ideas Recibidas</div>
        </div>
        <div className="open-stat-card">
          <div className="open-stat-num" style={{ color: 'var(--honey-primary)' }}>{underEvaluation}</div>
          <div className="open-stat-label">En Evaluación</div>
        </div>
        <div className="open-stat-card">
          <div className="open-stat-num" style={{ color: 'var(--green-primary)' }}>{implementedIdeas}</div>
          <div className="open-stat-label">Implementadas</div>
        </div>
        <div className="open-stat-card">
          <div className="open-stat-num" style={{ color: 'var(--citrus-primary)' }}>{totalVotes}</div>
          <div className="open-stat-label">Votos de la Comunidad</div>
        </div>
      </div>

      {/* ===== IMPLEMENTED IDEAS HIGHLIGHT ===== */}
      {implementedList.length > 0 && (
        <div className="glass-card" style={{ marginBottom: '3rem', borderLeft: '4px solid var(--green-primary)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '1.4rem' }}>🏆</span>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--green-dark)' }}>
              Ideas de la comunidad que llegaron al producto
            </h3>
          </div>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
            Estas propuestas fueron presentadas y votadas por el público, y nuestro equipo las integró oficialmente en INMUNOGUMMIS:
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            {implementedList.map((imp) => (
              <div
                key={imp.id}
                style={{
                  background: 'var(--green-light)',
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--green-border)',
                }}
              >
                <div style={{ fontWeight: '700', fontSize: '0.95rem', color: 'var(--green-dark)' }}>
                  🍓 {imp.title}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  Propuesta por {imp.author} • 👍 {imp.votes} votos
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ===== FILTERS ===== */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.75rem' }}>
        <div className="forum-categories-row" style={{ margin: 0 }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`forum-cat-btn ${selectedCat === cat ? 'active' : ''}`}
              onClick={() => setSelectedCat(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          style={{ width: 'auto', minWidth: '180px', padding: '0.45rem 0.8rem', borderRadius: 'var(--radius-full)' }}
        >
          {STATUS_FILTERS.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      {/* ===== PROPOSALS LIST ===== */}
      {filtered.length === 0 ? (
        <div className="glass-card" style={{ textAlign: 'center', padding: '3rem' }}>
          <span style={{ fontSize: '2.5rem' }}>💡</span>
          <h3 style={{ marginTop: '0.5rem' }}>No hay propuestas en esta categoría</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.25rem' }}>¡Sé el primero en proponer una idea para INMUNOGUMMIS!</p>
          <button className="btn btn-primary btn-sm" style={{ marginTop: '1rem' }} onClick={() => setShowModal(true)}>
            Crear Propuesta
          </button>
        </div>
      ) : (
        <div className="proposals-grid">
          {filtered.map((prop) => {
            const hasVoted = votedIds.includes(prop.id);
            const propComments = comments.filter((c) => c.targetId === prop.id);

            return (
              <div className="proposal-card" key={prop.id}>
                <div className="proposal-top">
                  <span className="proposal-cat">{prop.category}</span>
                  {getStatusBadge(prop.status)}
                </div>

                <h3 className="proposal-title">{prop.title}</h3>
                <p className="proposal-desc">{prop.description}</p>

                <div className="proposal-footer">
                  <div className="proposal-author">
                    Por: <strong>{prop.author}</strong>
                    <div style={{ fontSize: '0.72rem' }}>
                      {new Date(prop.date).toLocaleDateString('es-PE')}
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <button
                      className={`vote-button ${hasVoted ? 'voted' : ''}`}
                      onClick={() => handleVote(prop.id)}
                      title={hasVoted ? 'Ya votaste' : 'Votar por esta idea'}
                    >
                      👍 {prop.votes || 0}
                    </button>

                    <button
                      className="btn btn-sm btn-secondary"
                      onClick={() => setActiveProposalModal(prop)}
                      title="Ver comentarios"
                    >
                      💬 {propComments.length}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ===== MODAL: CREAR PROPUESTA ===== */}
      {showModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem',
            zIndex: 1000,
          }}
        >
          <div className="glass-card" style={{ maxWidth: '540px', width: '100%', padding: '2rem' }}>
            <h2 style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>💡 Publicar Nueva Propuesta</h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
              Comparte tu sugerencia para mejorar el sabor, presentación o formulación de INMUNOGUMMIS.
            </p>

            <form onSubmit={handleSubmitProposal} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', marginBottom: '0.35rem' }}>
                  Título de la Propuesta *
                </label>
                <input
                  type="text"
                  placeholder="Ej: Versión con sabor a Maracuyá"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  maxLength={90}
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', marginBottom: '0.35rem' }}>
                  Categoría *
                </label>
                <select value={formCategory} onChange={(e) => setFormCategory(e.target.value)}>
                  <option value="Sabores">Sabores</option>
                  <option value="Ingredientes">Ingredientes</option>
                  <option value="Presentación">Presentación</option>
                  <option value="Empaque">Empaque</option>
                  <option value="Textura">Textura</option>
                  <option value="Ideas Libres">Ideas Libres</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', marginBottom: '0.35rem' }}>
                  Tu Nombre o Apodo *
                </label>
                <input
                  type="text"
                  placeholder="Ej: Juan Pérez (Estudiante)"
                  value={formAuthor}
                  onChange={(e) => setFormAuthor(e.target.value)}
                  maxLength={50}
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', marginBottom: '0.35rem' }}>
                  Descripción de la Propuesta *
                </label>
                <textarea
                  rows={4}
                  placeholder="Explica qué cambio te gustaría ver y por qué crees que beneficiaría a las gomitas..."
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  maxLength={500}
                  required
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                  Cancelar
                </button>
                <button type="submit" className="btn btn-primary">
                  Publicar Idea
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ===== MODAL: DETALLE Y COMENTARIOS DE PROPUESTA ===== */}
      {activeProposalModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem',
            zIndex: 1000,
          }}
        >
          <div className="glass-card" style={{ maxWidth: '620px', width: '100%', maxHeight: '90vh', overflowY: 'auto', padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <div>
                <span className="proposal-cat">{activeProposalModal.category}</span>
                <h2 style={{ fontSize: '1.4rem', marginTop: '0.25rem' }}>{activeProposalModal.title}</h2>
              </div>
              <button
                onClick={() => setActiveProposalModal(null)}
                style={{ fontSize: '1.4rem', color: 'var(--text-dim)', padding: '0.2rem' }}
              >
                ✕
              </button>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              {getStatusBadge(activeProposalModal.status)}
            </div>

            <p style={{ fontSize: '1rem', color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '1.5rem' }}>
              {activeProposalModal.description}
            </p>

            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1.25rem', marginBottom: '1.5rem' }}>
              <h4 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>💬 Debate Comunitario</h4>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
                {comments.filter((c) => c.targetId === activeProposalModal.id).length === 0 ? (
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-dim)' }}>
                    Aún no hay comentarios sobre esta propuesta. ¡Sé el primero en opinar!
                  </p>
                ) : (
                  comments
                    .filter((c) => c.targetId === activeProposalModal.id)
                    .map((c) => (
                      <div key={c.id} className="forum-post-card" style={{ padding: '0.9rem 1.1rem' }}>
                        <div className="forum-post-header">
                          <span className="forum-post-author">{c.author}</span>
                          <span className="forum-post-date">{new Date(c.date).toLocaleDateString('es-PE')}</span>
                        </div>
                        <p className="forum-post-content">{c.content}</p>
                      </div>
                    ))
                )}
              </div>

              <form onSubmit={handleAddComment} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <input
                  type="text"
                  placeholder="Tu nombre..."
                  value={newCommentAuthor}
                  onChange={(e) => setNewCommentAuthor(e.target.value)}
                  maxLength={50}
                  required
                />
                <textarea
                  rows={2}
                  placeholder="Escribe tu opinión o sugerencia sobre esta propuesta..."
                  value={newCommentText}
                  onChange={(e) => setNewCommentText(e.target.value)}
                  maxLength={300}
                  required
                />
                <button type="submit" className="btn btn-sm btn-primary" style={{ alignSelf: 'flex-end' }}>
                  Comentar
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {toastMsg && <div className="toast">{toastMsg}</div>}
    </div>
  );
}
