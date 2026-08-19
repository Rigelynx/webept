import { useState } from 'react';
import { hashPassword } from '../utils/crypto';
import { DEFAULT_ADMIN_HASH } from '../data/initialData';

export default function AdminPanel({
  productContent,
  onProductContentChange,
  ingredientsList,
  onIngredientsChange,
  evolutionStages,
  onEvolutionChange,
  labExperiments,
  onLabChange,
  galleryPhotos,
  onGalleryChange,
  teamMembers,
  onTeamChange,
  proposals,
  onProposalsChange,
  comments,
  onCommentsChange,
  surveys,
  onSurveysChange,
  responses,
  adminPassHash,
  onAdminPassHashChange,
  onNavigate,
}) {
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return sessionStorage.getItem('inmuno_admin_logged') === 'true';
  });
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');

  // Active Admin Tab
  const [activeTab, setActiveTab] = useState('dashboard');
  const [toastMsg, setToastMsg] = useState('');

  // Local Form States
  const [editingIng, setEditingIng] = useState(null);
  const [editingStage, setEditingStage] = useState(null);
  const [editingLab, setEditingLab] = useState(null);
  const [editingMember, setEditingMember] = useState(null);

  // New Image upload state
  const [imgTitle, setImgTitle] = useState('');
  const [imgCat, setImgCat] = useState('Producto');
  const [imgDesc, setImgDesc] = useState('');
  const [imgBase64, setImgBase64] = useState('');

  // Password change state
  const [oldPass, setOldPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  // --- Auth Handlers ---
  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    if (!passwordInput) {
      setAuthError('Por favor ingresa la contraseña.');
      return;
    }

    const inputHash = await hashPassword(passwordInput);
    const expectedHash = adminPassHash || DEFAULT_ADMIN_HASH;

    if (inputHash === expectedHash) {
      setIsAuthenticated(true);
      sessionStorage.setItem('inmuno_admin_logged', 'true');
      setPasswordInput('');
      showToast('👋 ¡Bienvenido al Panel de Administración!');
    } else {
      setAuthError('Contraseña incorrecta. Inténtalo nuevamente.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('inmuno_admin_logged');
    showToast('Sesión de administrador cerrada.');
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (newPass.length < 6) {
      showToast('⚠️ La nueva contraseña debe tener al menos 6 caracteres.');
      return;
    }
    if (newPass !== confirmPass) {
      showToast('⚠️ Las contraseñas no coinciden.');
      return;
    }

    const oldHash = await hashPassword(oldPass);
    const expectedHash = adminPassHash || DEFAULT_ADMIN_HASH;

    if (oldHash !== expectedHash) {
      showToast('❌ La contraseña actual no es correcta.');
      return;
    }

    const newHash = await hashPassword(newPass);
    onAdminPassHashChange(newHash);
    setOldPass('');
    setNewPass('');
    setConfirmPass('');
    showToast('✅ Contraseña de administrador actualizada con éxito.');
  };

  // --- File to Base64 Handler ---
  const handleFileUpload = (e, callback) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 2.5 * 1024 * 1024) {
      showToast('⚠️ La imagen supera los 2.5MB. Prueba con una imagen más liviana.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      callback(reader.result);
      showToast('🖼️ Imagen cargada correctamente.');
    };
    reader.readAsDataURL(file);
  };

  // If not authenticated, render Login Screen
  if (!isAuthenticated) {
    return (
      <div className="admin-wrapper">
        <div className="admin-login-box">
          <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>🔐</div>
          <h2 style={{ fontSize: '1.6rem', marginBottom: '0.35rem' }}>INMUNOGUMMIS ADMIN</h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '1.75rem' }}>
            Acceso exclusivo para el equipo emprendedor y docente asesor.
          </p>

          {authError && (
            <div style={{ background: '#FEE2E2', color: '#DC2626', padding: '0.65rem', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', marginBottom: '1rem' }}>
              {authError}
            </div>
          )}

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <input
              type="password"
              placeholder="Contraseña de administrador..."
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              autoFocus
            />

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              Ingresar al Panel
            </button>
          </form>

          <button
            onClick={() => onNavigate('landing')}
            style={{ marginTop: '1.5rem', fontSize: '0.85rem', color: 'var(--text-dim)' }}
          >
            ← Volver a la página principal
          </button>
        </div>
      </div>
    );
  }

  // --- Real Stats Calculation ---
  const stats = {
    totalProposals: proposals.length,
    underEvaluation: proposals.filter((p) => p.status === 'EVALUACION').length,
    implemented: proposals.filter((p) => p.status === 'IMPLEMENTADA').length,
    totalSurveys: surveys.length,
    totalResponses: responses.length,
    totalComments: comments.length,
    totalPhotos: galleryPhotos.length,
    totalTeam: teamMembers.length,
  };

  return (
    <div className="admin-wrapper">
      <div className="admin-container">
        {/* ===== SIDEBAR NAVIGATION ===== */}
        <aside className="admin-sidebar">
          <div style={{ padding: '0.5rem 0.75rem', marginBottom: '0.5rem', borderBottom: '1px solid var(--border-subtle)' }}>
            <strong style={{ fontSize: '1rem', color: 'var(--text-main)' }}>🌿 CMS Admin</strong>
            <div style={{ fontSize: '0.75rem', color: 'var(--green-primary)', fontWeight: '600' }}>INMUNOGUMMIS</div>
          </div>

          <button
            className={`admin-tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            📊 Dashboard
          </button>
          <button
            className={`admin-tab-btn ${activeTab === 'product' ? 'active' : ''}`}
            onClick={() => setActiveTab('product')}
          >
            🍬 Producto & Hero
          </button>
          <button
            className={`admin-tab-btn ${activeTab === 'ingredients' ? 'active' : ''}`}
            onClick={() => setActiveTab('ingredients')}
          >
            🌿 Ingredientes
          </button>
          <button
            className={`admin-tab-btn ${activeTab === 'stages' ? 'active' : ''}`}
            onClick={() => setActiveTab('stages')}
          >
            🧪 Proceso & Lab
          </button>
          <button
            className={`admin-tab-btn ${activeTab === 'gallery' ? 'active' : ''}`}
            onClick={() => setActiveTab('gallery')}
          >
            📸 Galería e Imágenes
          </button>
          <button
            className={`admin-tab-btn ${activeTab === 'surveys' ? 'active' : ''}`}
            onClick={() => setActiveTab('surveys')}
          >
            📋 Encuestas
          </button>
          <button
            className={`admin-tab-btn ${activeTab === 'proposals' ? 'active' : ''}`}
            onClick={() => setActiveTab('proposals')}
          >
            💡 Propuestas OPEN
          </button>
          <button
            className={`admin-tab-btn ${activeTab === 'forum' ? 'active' : ''}`}
            onClick={() => setActiveTab('forum')}
          >
            💬 Foro & Moderación
          </button>
          <button
            className={`admin-tab-btn ${activeTab === 'team' ? 'active' : ''}`}
            onClick={() => setActiveTab('team')}
          >
            👥 Equipo Estudiantil
          </button>
          <button
            className={`admin-tab-btn ${activeTab === 'security' ? 'active' : ''}`}
            onClick={() => setActiveTab('security')}
          >
            🔑 Seguridad
          </button>

          <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <button
              className="btn btn-sm btn-secondary"
              onClick={() => onNavigate('landing')}
              style={{ width: '100%', justifyContent: 'center' }}
            >
              🌐 Ver Web Pública
            </button>
            <button
              className="btn btn-sm btn-danger"
              onClick={handleLogout}
              style={{ width: '100%', justifyContent: 'center' }}
            >
              Cerrar Sesión
            </button>
          </div>
        </aside>

        {/* ===== MAIN CONTENT AREA ===== */}
        <main className="admin-main-card">
          {/* ----- TAB: DASHBOARD ----- */}
          {activeTab === 'dashboard' && (
            <div>
              <div className="admin-section-title">
                <span>📊 Resumen General del Sistema</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Datos en Tiempo Real</span>
              </div>

              <div className="open-stats-grid" style={{ marginBottom: '2.5rem' }}>
                <div className="open-stat-card">
                  <div className="open-stat-num">{stats.totalProposals}</div>
                  <div className="open-stat-label">Propuestas Recibidas</div>
                </div>
                <div className="open-stat-card">
                  <div className="open-stat-num" style={{ color: 'var(--honey-primary)' }}>{stats.underEvaluation}</div>
                  <div className="open-stat-label">En Evaluación</div>
                </div>
                <div className="open-stat-card">
                  <div className="open-stat-num" style={{ color: 'var(--green-primary)' }}>{stats.implemented}</div>
                  <div className="open-stat-label">Implementadas</div>
                </div>
                <div className="open-stat-card">
                  <div className="open-stat-num" style={{ color: 'var(--citrus-primary)' }}>{stats.totalResponses}</div>
                  <div className="open-stat-label">Respuestas Encuestas</div>
                </div>
                <div className="open-stat-card">
                  <div className="open-stat-num">{stats.totalComments}</div>
                  <div className="open-stat-label">Comentarios en Foro</div>
                </div>
                <div className="open-stat-card">
                  <div className="open-stat-num">{stats.totalPhotos}</div>
                  <div className="open-stat-label">Fotos en Galería</div>
                </div>
              </div>

              <div className="glass-card" style={{ background: 'var(--bg-surface-alt)' }}>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>🚀 Accesos Rápidos de Gestión</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                  Todo cambio guardado aquí se refleja automáticamente en la web pública para el concurso Crea y Emprende 2026.
                </p>
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <button className="btn btn-sm btn-primary" onClick={() => setActiveTab('proposals')}>
                    Moderar Propuestas ({stats.underEvaluation} pendientes)
                  </button>
                  <button className="btn btn-sm btn-amber" onClick={() => setActiveTab('gallery')}>
                    Subir Nuevas Fotos
                  </button>
                  <button className="btn btn-sm btn-secondary" onClick={() => setActiveTab('product')}>
                    Editar Textos del Producto
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ----- TAB: PRODUCT & HERO ----- */}
          {activeTab === 'product' && (
            <div>
              <div className="admin-section-title">
                <span>🍬 Edición de Textos & Producto</span>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  showToast('✅ Datos del producto actualizados correctamente.');
                }}
                style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
              >
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontWeight: '700', fontSize: '0.85rem', marginBottom: '0.35rem' }}>
                      Distintivo Hero (Badge)
                    </label>
                    <input
                      type="text"
                      value={productContent.heroBadge || ''}
                      onChange={(e) => onProductContentChange({ ...productContent, heroBadge: e.target.value })}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontWeight: '700', fontSize: '0.85rem', marginBottom: '0.35rem' }}>
                      Nombre del Emprendimiento (Título)
                    </label>
                    <input
                      type="text"
                      value={productContent.heroTitle || ''}
                      onChange={(e) => onProductContentChange({ ...productContent, heroTitle: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontWeight: '700', fontSize: '0.85rem', marginBottom: '0.35rem' }}>
                    Subtítulo / Eslogan Principal
                  </label>
                  <input
                    type="text"
                    value={productContent.heroSubtitle || ''}
                    onChange={(e) => onProductContentChange({ ...productContent, heroSubtitle: e.target.value })}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontWeight: '700', fontSize: '0.85rem', marginBottom: '0.35rem' }}>
                    Descripción del Proyecto (Hero)
                  </label>
                  <textarea
                    rows={3}
                    value={productContent.heroDesc || ''}
                    onChange={(e) => onProductContentChange({ ...productContent, heroDesc: e.target.value })}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontWeight: '700', fontSize: '0.85rem', marginBottom: '0.35rem' }}>
                      Nombre del Producto
                    </label>
                    <input
                      type="text"
                      value={productContent.productName || ''}
                      onChange={(e) => onProductContentChange({ ...productContent, productName: e.target.value })}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontWeight: '700', fontSize: '0.85rem', marginBottom: '0.35rem' }}>
                      Presentación
                    </label>
                    <input
                      type="text"
                      value={productContent.presentation || ''}
                      onChange={(e) => onProductContentChange({ ...productContent, presentation: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontWeight: '700', fontSize: '0.85rem', marginBottom: '0.35rem' }}>
                    Descripción Detallada del Producto
                  </label>
                  <textarea
                    rows={3}
                    value={productContent.productDesc || ''}
                    onChange={(e) => onProductContentChange({ ...productContent, productDesc: e.target.value })}
                  />
                </div>

                {/* Image Upload for Hero / Product */}
                <div>
                  <label style={{ display: 'block', fontWeight: '700', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
                    📸 Imagen Principal del Producto / Frasco
                  </label>
                  <div className="image-upload-zone">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        handleFileUpload(e, (b64) =>
                          onProductContentChange({
                            ...productContent,
                            heroImage: b64,
                            productImage: b64,
                          })
                        )
                      }
                      style={{ display: 'none' }}
                      id="product-file-input"
                    />
                    <label htmlFor="product-file-input" style={{ cursor: 'pointer', display: 'block' }}>
                      <span style={{ fontSize: '1.8rem' }}>📁</span>
                      <div style={{ fontWeight: '600', marginTop: '0.25rem' }}>
                        Haz clic para seleccionar una foto de tu dispositivo
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>
                        JPG, PNG, WEBP (se guardará automáticamente como imagen principal)
                      </div>
                    </label>
                  </div>
                  {productContent.heroImage && (
                    <div style={{ marginTop: '0.75rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <img
                        src={productContent.heroImage}
                        alt="Preview"
                        style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }}
                      />
                      <button
                        type="button"
                        className="btn btn-sm btn-danger"
                        onClick={() =>
                          onProductContentChange({
                            ...productContent,
                            heroImage: '',
                            productImage: '',
                          })
                        }
                      >
                        Restaurar Imagen por Defecto
                      </button>
                    </div>
                  )}
                </div>

                <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
                  💾 Guardar Cambios
                </button>
              </form>
            </div>
          )}

          {/* ----- TAB: INGREDIENTS ----- */}
          {activeTab === 'ingredients' && (
            <div>
              <div className="admin-section-title">
                <span>🌿 Administrador de Ingredientes</span>
                <button
                  className="btn btn-sm btn-primary"
                  onClick={() =>
                    setEditingIng({
                      id: `ing-${Date.now()}`,
                      name: '',
                      emoji: '🌿',
                      desc: '',
                      role: '',
                      visible: true,
                      order: ingredientsList.length + 1,
                    })
                  }
                >
                  + Agregar Ingrediente
                </button>
              </div>

              {editingIng && (
                <div className="glass-card" style={{ marginBottom: '1.5rem', background: 'var(--bg-surface-alt)' }}>
                  <h4 style={{ marginBottom: '1rem' }}>
                    {editingIng.name ? `Editar: ${editingIng.name}` : 'Nuevo Ingrediente'}
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr 1fr', gap: '0.75rem', marginBottom: '0.75rem' }}>
                    <div>
                      <label style={{ fontSize: '0.8rem', fontWeight: '700' }}>Emoji</label>
                      <input
                        type="text"
                        value={editingIng.emoji}
                        onChange={(e) => setEditingIng({ ...editingIng, emoji: e.target.value })}
                        maxLength={4}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.8rem', fontWeight: '700' }}>Nombre</label>
                      <input
                        type="text"
                        value={editingIng.name}
                        onChange={(e) => setEditingIng({ ...editingIng, name: e.target.value })}
                        placeholder="Ej: Camu Camu"
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.8rem', fontWeight: '700' }}>Función / Rol</label>
                      <input
                        type="text"
                        value={editingIng.role}
                        onChange={(e) => setEditingIng({ ...editingIng, role: e.target.value })}
                        placeholder="Ej: Aporte antioxidante"
                      />
                    </div>
                  </div>

                  <div style={{ marginBottom: '0.75rem' }}>
                    <label style={{ fontSize: '0.8rem', fontWeight: '700' }}>Descripción</label>
                    <textarea
                      rows={2}
                      value={editingIng.desc}
                      onChange={(e) => setEditingIng({ ...editingIng, desc: e.target.value })}
                    />
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      className="btn btn-sm btn-primary"
                      onClick={() => {
                        const exists = ingredientsList.find((i) => i.id === editingIng.id);
                        if (exists) {
                          onIngredientsChange(ingredientsList.map((i) => (i.id === editingIng.id ? editingIng : i)));
                        } else {
                          onIngredientsChange([...ingredientsList, editingIng]);
                        }
                        setEditingIng(null);
                        showToast('Ingrediente guardado.');
                      }}
                    >
                      Guardar
                    </button>
                    <button className="btn btn-sm btn-secondary" onClick={() => setEditingIng(null)}>
                      Cancelar
                    </button>
                  </div>
                </div>
              )}

              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Emoji</th>
                    <th>Nombre</th>
                    <th>Función</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {ingredientsList.map((ing) => (
                    <tr key={ing.id}>
                      <td style={{ fontSize: '1.4rem' }}>{ing.emoji}</td>
                      <td><strong>{ing.name}</strong></td>
                      <td>{ing.role}</td>
                      <td>
                        <button
                          style={{
                            padding: '0.25rem 0.6rem',
                            borderRadius: 'var(--radius-sm)',
                            background: ing.visible ? '#DCFCE7' : '#F1F5F9',
                            color: ing.visible ? '#15803D' : '#64748B',
                            fontWeight: '600',
                            fontSize: '0.75rem',
                          }}
                          onClick={() => {
                            onIngredientsChange(
                              ingredientsList.map((i) =>
                                i.id === ing.id ? { ...i, visible: !i.visible } : i
                              )
                            );
                          }}
                        >
                          {ing.visible ? '👁️ Visible' : '🙈 Oculto'}
                        </button>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-secondary" onClick={() => setEditingIng(ing)}>
                          ✏️
                        </button>{' '}
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => {
                            if (confirm(`¿Eliminar ${ing.name}?`)) {
                              onIngredientsChange(ingredientsList.filter((i) => i.id !== ing.id));
                              showToast('Ingrediente eliminado.');
                            }
                          }}
                        >
                          🗑️
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* ----- TAB: STAGES & LAB ----- */}
          {activeTab === 'stages' && (
            <div>
              <div className="admin-section-title">
                <span>🧪 Línea Temporal & INMUNOGUMMIS LAB</span>
              </div>

              <h4 style={{ marginBottom: '0.75rem' }}>Evolución / Timeline</h4>
              <table className="admin-table" style={{ marginBottom: '2.5rem' }}>
                <thead>
                  <tr>
                    <th>Fecha</th>
                    <th>Hito / Título</th>
                    <th>Descripción</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {evolutionStages.map((stg) => (
                    <tr key={stg.id}>
                      <td style={{ fontWeight: '600' }}>{stg.date}</td>
                      <td>{stg.title}</td>
                      <td style={{ fontSize: '0.85rem' }}>{stg.desc}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => {
                            if (confirm(`¿Eliminar etapa "${stg.title}"?`)) {
                              onEvolutionChange(evolutionStages.filter((s) => s.id !== stg.id));
                              showToast('Etapa eliminada.');
                            }
                          }}
                        >
                          🗑️
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <h4 style={{ marginBottom: '0.75rem' }}>Experimentos de Laboratorio</h4>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Insignia</th>
                    <th>Experimento</th>
                    <th>Detalles</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {labExperiments.map((lab) => (
                    <tr key={lab.id}>
                      <td><span className="lab-badge">{lab.badge}</span></td>
                      <td><strong>{lab.title}</strong></td>
                      <td style={{ fontSize: '0.85rem' }}>{lab.desc}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => {
                            if (confirm(`¿Eliminar experimento "${lab.title}"?`)) {
                              onLabChange(labExperiments.filter((l) => l.id !== lab.id));
                              showToast('Experimento eliminado.');
                            }
                          }}
                        >
                          🗑️
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* ----- TAB: GALLERY & IMAGES ----- */}
          {activeTab === 'gallery' && (
            <div>
              <div className="admin-section-title">
                <span>📸 Gestor de Galería & Fotografías</span>
              </div>

              {/* Upload Box */}
              <div className="glass-card" style={{ background: 'var(--bg-surface-alt)', marginBottom: '2rem' }}>
                <h4 style={{ marginBottom: '0.75rem' }}>Subir Nueva Fotografía</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: '700' }}>Título de la Foto *</label>
                    <input
                      type="text"
                      placeholder="Ej: Elaboración de gomitas en taller"
                      value={imgTitle}
                      onChange={(e) => setImgTitle(e.target.value)}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: '700' }}>Categoría *</label>
                    <select value={imgCat} onChange={(e) => setImgCat(e.target.value)}>
                      <option value="Producto">Producto</option>
                      <option value="Ingredientes">Ingredientes</option>
                      <option value="Laboratorio">Laboratorio</option>
                      <option value="Equipo">Equipo</option>
                      <option value="Proceso">Proceso</option>
                      <option value="Otras">Otras</option>
                    </select>
                  </div>
                </div>

                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ fontSize: '0.8rem', fontWeight: '700' }}>Descripción breve</label>
                  <input
                    type="text"
                    placeholder="Ej: Foto real de las pruebas de moldeado..."
                    value={imgDesc}
                    onChange={(e) => setImgDesc(e.target.value)}
                  />
                </div>

                <div className="image-upload-zone" style={{ marginBottom: '1rem' }}>
                  <input
                    type="file"
                    accept="image/*"
                    id="gallery-file-input"
                    onChange={(e) => handleFileUpload(e, (b64) => setImgBase64(b64))}
                    style={{ display: 'none' }}
                  />
                  <label htmlFor="gallery-file-input" style={{ cursor: 'pointer', display: 'block' }}>
                    <span style={{ fontSize: '1.6rem' }}>📷</span>
                    <div style={{ fontWeight: '600' }}>
                      {imgBase64 ? '✅ Imagen seleccionada' : 'Selecciona una foto de tu dispositivo'}
                    </div>
                  </label>
                </div>

                {imgBase64 && (
                  <img
                    src={imgBase64}
                    alt="Preview"
                    style={{ width: '120px', height: '90px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', marginBottom: '1rem' }}
                  />
                )}

                <button
                  className="btn btn-primary btn-sm"
                  disabled={!imgTitle || !imgBase64}
                  onClick={() => {
                    const newPhoto = {
                      id: `gal-${Date.now()}`,
                      title: imgTitle,
                      category: imgCat,
                      desc: imgDesc,
                      src: imgBase64,
                      public: true,
                    };
                    onGalleryChange([newPhoto, ...galleryPhotos]);
                    setImgTitle('');
                    setImgDesc('');
                    setImgBase64('');
                    showToast('🎉 Fotografía añadida a la galería.');
                  }}
                >
                  Publicar en Galería
                </button>
              </div>

              {/* Photos List */}
              <div className="image-preview-grid">
                {galleryPhotos.map((photo) => (
                  <div className="image-preview-item" key={photo.id}>
                    {photo.src ? (
                      <img src={photo.src} alt={photo.title} />
                    ) : (
                      <div
                        style={{
                          height: '110px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          background: 'var(--bg-subtle)',
                          fontSize: '1.5rem',
                        }}
                      >
                        📷
                      </div>
                    )}
                    <button
                      className="del-img-btn"
                      onClick={() => {
                        if (confirm(`¿Eliminar foto "${photo.title}"?`)) {
                          onGalleryChange(galleryPhotos.filter((p) => p.id !== photo.id));
                          showToast('Foto eliminada.');
                        }
                      }}
                      title="Eliminar"
                    >
                      ✕
                    </button>
                    <div style={{ padding: '0.4rem', fontSize: '0.75rem', background: 'white' }}>
                      <div style={{ fontWeight: '700', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {photo.title}
                      </div>
                      <div style={{ color: 'var(--green-primary)' }}>{photo.category}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ----- TAB: SURVEYS ----- */}
          {activeTab === 'surveys' && (
            <div>
              <div className="admin-section-title">
                <span>📋 Gestión de Encuestas</span>
                <button className="btn btn-sm btn-primary" onClick={() => onNavigate('surveys')}>
                  Abrir Diseñador / Vista de Encuestas
                </button>
              </div>

              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                Total de respuestas recopiladas en la plataforma: <strong>{responses.length}</strong>
              </p>

              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Título</th>
                    <th>Preguntas</th>
                    <th>Estado</th>
                    <th>Respuestas</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {surveys.map((srv) => {
                    const count = responses.filter((r) => r.surveyId === srv.id).length;
                    return (
                      <tr key={srv.id}>
                        <td><strong>{srv.title}</strong></td>
                        <td>{srv.questions?.length || 0}</td>
                        <td>
                          <button
                            style={{
                              padding: '0.2rem 0.5rem',
                              borderRadius: 'var(--radius-sm)',
                              background: srv.status === 'published' ? '#DCFCE7' : '#FEF3C7',
                              color: srv.status === 'published' ? '#15803D' : '#B45309',
                              fontSize: '0.75rem',
                              fontWeight: '700',
                            }}
                            onClick={() => {
                              onSurveysChange(
                                surveys.map((s) =>
                                  s.id === srv.id
                                    ? { ...s, status: s.status === 'published' ? 'draft' : 'published' }
                                    : s
                                )
                              );
                              showToast('Estado de encuesta actualizado.');
                            }}
                          >
                            {srv.status === 'published' ? '🟢 Publicada' : '🟡 Borrador'}
                          </button>
                        </td>
                        <td>{count} votos</td>
                        <td>
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => {
                              if (confirm(`¿Eliminar la encuesta "${srv.title}"?`)) {
                                onSurveysChange(surveys.filter((s) => s.id !== srv.id));
                                showToast('Encuesta eliminada.');
                              }
                            }}
                          >
                            🗑️
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* ----- TAB: OPEN PROPOSALS ----- */}
          {activeTab === 'proposals' && (
            <div>
              <div className="admin-section-title">
                <span>💡 Moderación de Propuestas (INMUNOGUMMIS OPEN)</span>
              </div>

              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Propuesta</th>
                    <th>Autor</th>
                    <th>Votos</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {proposals.map((prop) => (
                    <tr key={prop.id}>
                      <td>
                        <strong>{prop.title}</strong>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                          {prop.category}
                        </div>
                      </td>
                      <td style={{ fontSize: '0.85rem' }}>{prop.author}</td>
                      <td>👍 {prop.votes || 0}</td>
                      <td>
                        <select
                          value={prop.status}
                          onChange={(e) => {
                            onProposalsChange(
                              proposals.map((p) =>
                                p.id === prop.id ? { ...p, status: e.target.value } : p
                              )
                            );
                            showToast(`Estado cambiado a ${e.target.value}`);
                          }}
                          style={{ padding: '0.3rem 0.6rem', fontSize: '0.82rem' }}
                        >
                          <option value="NUEVA">⚪ NUEVA</option>
                          <option value="DISCUSION">🔵 EN DISCUSIÓN</option>
                          <option value="EVALUACION">🟡 EN EVALUACIÓN</option>
                          <option value="IMPLEMENTADA">🟢 IMPLEMENTADA</option>
                          <option value="DESCARTADA">🔴 DESCARTADA</option>
                        </select>
                      </td>
                      <td>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => {
                            if (confirm(`¿Eliminar propuesta "${prop.title}"?`)) {
                              onProposalsChange(proposals.filter((p) => p.id !== prop.id));
                              showToast('Propuesta eliminada.');
                            }
                          }}
                        >
                          🗑️
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* ----- TAB: FORUM MODERATION ----- */}
          {activeTab === 'forum' && (
            <div>
              <div className="admin-section-title">
                <span>💬 Moderación de Comunidad & Foro</span>
              </div>

              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Autor</th>
                    <th>Categoría / Tema</th>
                    <th>Mensaje</th>
                    <th>Fecha</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {comments.map((com) => (
                    <tr key={com.id}>
                      <td><strong>{com.author}</strong></td>
                      <td><span className="product-pill">{com.targetId}</span></td>
                      <td style={{ fontSize: '0.88rem' }}>{com.content}</td>
                      <td style={{ fontSize: '0.78rem' }}>
                        {new Date(com.date).toLocaleDateString('es-PE')}
                      </td>
                      <td>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => {
                            if (confirm('¿Eliminar este comentario?')) {
                              onCommentsChange(comments.filter((c) => c.id !== com.id));
                              showToast('Comentario eliminado.');
                            }
                          }}
                        >
                          🗑️
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* ----- TAB: TEAM MEMBERS ----- */}
          {activeTab === 'team' && (
            <div>
              <div className="admin-section-title">
                <span>👥 Gestión del Equipo Estudiantil</span>
                <button
                  className="btn btn-sm btn-primary"
                  onClick={() =>
                    setEditingMember({
                      id: `team-${Date.now()}`,
                      name: '',
                      role: '',
                      desc: '',
                      visible: true,
                    })
                  }
                >
                  + Agregar Integrante
                </button>
              </div>

              {editingMember && (
                <div className="glass-card" style={{ marginBottom: '1.5rem', background: 'var(--bg-surface-alt)' }}>
                  <h4 style={{ marginBottom: '0.75rem' }}>
                    {editingMember.name ? `Editar: ${editingMember.name}` : 'Nuevo Integrante'}
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '0.75rem' }}>
                    <div>
                      <label style={{ fontSize: '0.8rem', fontWeight: '700' }}>Nombre Completo *</label>
                      <input
                        type="text"
                        value={editingMember.name}
                        onChange={(e) => setEditingMember({ ...editingMember, name: e.target.value })}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.8rem', fontWeight: '700' }}>Cargo / Rol *</label>
                      <input
                        type="text"
                        value={editingMember.role}
                        onChange={(e) => setEditingMember({ ...editingMember, role: e.target.value })}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      className="btn btn-sm btn-primary"
                      onClick={() => {
                        const exists = teamMembers.find((m) => m.id === editingMember.id);
                        if (exists) {
                          onTeamChange(teamMembers.map((m) => (m.id === editingMember.id ? editingMember : m)));
                        } else {
                          onTeamChange([...teamMembers, editingMember]);
                        }
                        setEditingMember(null);
                        showToast('Integrante guardado.');
                      }}
                    >
                      Guardar
                    </button>
                    <button className="btn btn-sm btn-secondary" onClick={() => setEditingMember(null)}>
                      Cancelar
                    </button>
                  </div>
                </div>
              )}

              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Nombre</th>
                    <th>Rol / Función</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {teamMembers.map((m) => (
                    <tr key={m.id}>
                      <td><strong>{m.name}</strong></td>
                      <td>{m.role}</td>
                      <td>
                        <button
                          style={{
                            padding: '0.2rem 0.5rem',
                            borderRadius: 'var(--radius-sm)',
                            background: m.visible ? '#DCFCE7' : '#F1F5F9',
                            color: m.visible ? '#15803D' : '#64748B',
                            fontSize: '0.75rem',
                            fontWeight: '600',
                          }}
                          onClick={() => {
                            onTeamChange(
                              teamMembers.map((tm) => (tm.id === m.id ? { ...tm, visible: !tm.visible } : tm))
                            );
                          }}
                        >
                          {m.visible ? '👁️ Visible' : '🙈 Oculto'}
                        </button>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-secondary" onClick={() => setEditingMember(m)}>
                          ✏️
                        </button>{' '}
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => {
                            if (confirm(`¿Eliminar a ${m.name}?`)) {
                              onTeamChange(teamMembers.filter((tm) => tm.id !== m.id));
                              showToast('Integrante eliminado.');
                            }
                          }}
                        >
                          🗑️
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* ----- TAB: SECURITY ----- */}
          {activeTab === 'security' && (
            <div style={{ maxWidth: '480px' }}>
              <div className="admin-section-title">
                <span>🔑 Seguridad & Contraseña</span>
              </div>

              <form onSubmit={handleChangePassword} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', marginBottom: '0.35rem' }}>
                    Contraseña Actual *
                  </label>
                  <input
                    type="password"
                    value={oldPass}
                    onChange={(e) => setOldPass(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', marginBottom: '0.35rem' }}>
                    Nueva Contraseña *
                  </label>
                  <input
                    type="password"
                    value={newPass}
                    onChange={(e) => setNewPass(e.target.value)}
                    placeholder="Mínimo 6 caracteres..."
                    required
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', marginBottom: '0.35rem' }}>
                    Confirmar Nueva Contraseña *
                  </label>
                  <input
                    type="password"
                    value={confirmPass}
                    onChange={(e) => setConfirmPass(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ marginTop: '0.5rem' }}>
                  Actualizar Contraseña
                </button>
              </form>
            </div>
          )}
        </main>
      </div>

      {toastMsg && <div className="toast">{toastMsg}</div>}
    </div>
  );
}
