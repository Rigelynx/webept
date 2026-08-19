import heroImgDefault from '../assets/hero-product.png';

export default function LandingPage({
  productContent,
  ingredientsList,
  evolutionStages,
  labExperiments,
  galleryPhotos,
  teamMembers,
  onNavigate,
  onNavigateSection,
}) {
  const p = productContent || {};
  const visibleIngredients = (ingredientsList || [])
    .filter((i) => i.visible !== false)
    .sort((a, b) => (a.order || 0) - (b.order || 0));

  const visibleTeam = (teamMembers || []).filter((m) => m.visible !== false);
  const visibleGallery = (galleryPhotos || []).filter((g) => g.public !== false);

  const heroImageSrc = p.heroImage || heroImgDefault;
  const productImageSrc = p.productImage || heroImageSrc;

  return (
    <div className="page-content">
      {/* ===== HERO SECTION ===== */}
      <section className="hero-section" id="hero">
        <div className="hero-inner">
          <div className="hero-badge-pill">
            <span className="badge-dot" />
            <span>{p.heroBadge || 'Crea y Emprende 2026'}</span>
          </div>

          <h1 className="hero-title">
            {p.heroTitle || 'INMUNOGUMMIS'}
          </h1>

          <p className="hero-subtitle">
            {p.heroSubtitle || 'Gomitas que nacen de nuestra idea y mejoran con la tuya.'}
          </p>

          <p style={{ maxWidth: '620px', color: 'var(--text-muted)', marginBottom: '1.75rem', fontSize: '0.98rem' }}>
            {p.heroDesc || 'Emprendimiento escolar desarrollado por el equipo TON — Águila de los Andes de la IES San Román / José Ignacio Miranda (Juliaca). Nutrición natural, vitalidad y co-creación comunitaria.'}
          </p>

          <div className="hero-buttons">
            <button
              className="btn btn-primary"
              onClick={() => onNavigateSection('producto')}
            >
              Conoce el producto
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </button>

            <button
              className="btn btn-amber"
              onClick={() => onNavigate('open')}
            >
              💡 Participa en INMUNOGUMMIS OPEN
            </button>
          </div>

          <div className="hero-image-card">
            <img
              src={heroImageSrc}
              alt="Frasco INMUNOGUMMIS"
              className="hero-image"
              loading="lazy"
            />
            <div className="hero-image-caption">
              <span>🌿 100% Insumos Naturales Andinos</span>
              <span>🍬 Presentación: {p.presentation || 'Frasco de 60 gomitas'}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== VALUE PROPOSITION ("¿Por qué INMUNOGUMMIS?") ===== */}
      <section className="section-reveal revealed" style={{ marginTop: '4rem' }}>
        <div className="section-header">
          <span className="section-badge">Propuesta de Valor</span>
          <h2 className="section-title">{p.valuePropTitle || '¿Por qué INMUNOGUMMIS?'}</h2>
          <p className="section-subtitle">
            {p.valuePropSubtitle || 'Diseñado para brindar bienestar y vitalidad de manera práctica, accesible y deliciosa.'}
          </p>
        </div>

        <div className="value-grid">
          <div className="value-card">
            <div className="value-icon">🍊</div>
            <h3 className="value-title">Formato Práctico y Agradable</h3>
            <p className="value-desc">
              Gomitas masticables suaves con sabor frutal natural, ideales para consumir en cualquier momento del día sin complicaciones.
            </p>
          </div>

          <div className="value-card">
            <div className="value-icon amber">🍯</div>
            <h3 className="value-title">Insumos Naturales Seleccionados</h3>
            <p className="value-desc">
              Elaboradas con miel pura de abeja, propóleo, jengibre, limón, eucalipto y vitamina C, valorando las tradiciones saludables de nuestra región.
            </p>
          </div>

          <div className="value-card">
            <div className="value-icon orange">🔓</div>
            <h3 className="value-title">Evolución con la Comunidad</h3>
            <p className="value-desc">
              No es un producto cerrado. A través de <strong>INMUNOGUMMIS OPEN</strong> y encuestas, tú propones nuevos sabores y mejoras reales.
            </p>
          </div>
        </div>
      </section>

      {/* ===== PRODUCT SECTION ===== */}
      <section className="product-section" id="producto">
        <div className="product-container">
          <div className="product-gallery">
            <img
              src={productImageSrc}
              alt="Frasco de 60 gomitas INMUNOGUMMIS"
              className="product-main-img"
            />
            <div className="product-badges-row">
              <span className="product-pill">🍯 Miel pura</span>
              <span className="product-pill">🍊 Vitamina C</span>
              <span className="product-pill">🐝 Propóleo</span>
              <span className="product-pill">🌿 Eucalipto</span>
            </div>
          </div>

          <div className="product-details">
            <span className="section-badge" style={{ margin: 0 }}>Ficha del Producto</span>
            <h2 className="product-title">{p.productName || 'INMUNOGUMMIS'}</h2>
            
            <div className="product-presentation">
              📦 {p.presentation || 'Frasco de 60 gomitas'}
            </div>

            <p className="product-desc">
              {p.productDesc || 'Gomitas nutritivas formuladas responsablemente como iniciativa escolar. Brindan energía, frescura y vitalidad para acompañar tus actividades cotidianas.'}
            </p>

            <ul className="product-specs-list">
              <li><span className="check">✓</span> <strong>Presentación:</strong> Frasco sellado con 60 unidades.</li>
              <li><span className="check">✓</span> <strong>Sabor:</strong> Equilibrio cítrico-dulce con toque aromático natural.</li>
              <li><span className="check">✓</span> <strong>Consumo sugerido:</strong> 1 a 2 gomitas diarias como complemento nutritivo.</li>
              <li><span className="check">✓</span> <strong>Enfoque responsable:</strong> Alimento nutritivo artesanal, no medicamento.</li>
            </ul>

            <div style={{ marginTop: '1rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button className="btn btn-primary" onClick={() => onNavigate('surveys')}>
                📊 Opina sobre el producto
              </button>
              <button className="btn btn-secondary" onClick={() => onNavigate('open')}>
                💡 Proponer nueva versión
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== INGREDIENTS SECTION ===== */}
      <section className="section-reveal revealed" id="ingredientes">
        <div className="section-header">
          <span className="section-badge">Naturaleza & Sabor</span>
          <h2 className="section-title">Nuestros Ingredientes</h2>
          <p className="section-subtitle">
            Cada insumo cumple una función específica dentro de la receta de INMUNOGUMMIS.
          </p>
        </div>

        <div className="ingredients-grid">
          {visibleIngredients.map((ing) => (
            <div className="ingredient-card" key={ing.id}>
              <div className="ingredient-header">
                <span className="ingredient-emoji">{ing.emoji || '🌿'}</span>
                <div>
                  <h3 className="ingredient-name">{ing.name}</h3>
                </div>
              </div>
              <p className="ingredient-desc">{ing.desc}</p>
              <div className="ingredient-role">{ing.role}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== EVOLUTION TIMELINE SECTION ===== */}
      <section className="section-reveal revealed" id="proceso">
        <div className="section-header">
          <span className="section-badge">Trayectoria</span>
          <h2 className="section-title">Así ha evolucionado INMUNOGUMMIS</h2>
          <p className="section-subtitle">
            Del salón de clases a un prototipo validado por encuestas reales de la comunidad.
          </p>
        </div>

        <div className="timeline-wrapper">
          {(evolutionStages || []).map((step) => (
            <div
              className={`timeline-item ${step.status === 'current' ? 'active' : ''}`}
              key={step.id}
            >
              <div className="timeline-dot" />
              <div className="timeline-card">
                <span style={{ fontSize: '0.78rem', fontWeight: '700', color: 'var(--honey-primary)' }}>
                  {step.date}
                </span>
                <h3 className="timeline-title">{step.title}</h3>
                <p className="timeline-desc">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== INMUNOGUMMIS LAB SECTION ===== */}
      <section className="section-reveal revealed">
        <div className="section-header">
          <span className="section-badge">Innovación Continua</span>
          <h2 className="section-title">INMUNOGUMMIS LAB</h2>
          <p className="section-subtitle">
            Pruebas, formulaciones experimentales y próximos pasos de desarrollo.
          </p>
        </div>

        <div className="lab-grid">
          {(labExperiments || []).map((lab) => (
            <div className="lab-card" key={lab.id}>
              <span className="lab-badge">{lab.badge}</span>
              <h3 style={{ fontSize: '1.15rem', color: 'var(--text-main)' }}>{lab.title}</h3>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                {lab.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== REAL GALLERY SECTION ===== */}
      {visibleGallery.length > 0 && (
        <section className="section-reveal revealed" id="galeria">
          <div className="section-header">
            <span className="section-badge">Registro Visual</span>
            <h2 className="section-title">Galería del Proyecto</h2>
            <p className="section-subtitle">
              Fotografías del proceso de elaboración, pruebas de moldeado y trabajo en equipo.
            </p>
          </div>

          <div className="gallery-grid">
            {visibleGallery.map((img) => (
              <div className="gallery-card" key={img.id}>
                {img.src ? (
                  <img src={img.src} alt={img.title} className="gallery-img" loading="lazy" />
                ) : (
                  <div
                    className="gallery-img"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'var(--bg-surface-alt)',
                      color: 'var(--text-dim)',
                      fontSize: '2rem',
                    }}
                  >
                    📷
                  </div>
                )}
                <div className="gallery-info">
                  <div className="gallery-category">{img.category}</div>
                  <h4 className="gallery-title">{img.title}</h4>
                  {img.desc && <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{img.desc}</p>}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ===== TEAM SECTION ===== */}
      <section className="section-reveal revealed" id="equipo">
        <div className="team-container">
          <div className="team-header-info">
            <span className="section-badge">Equipo Emprendedor</span>
            <h2 className="team-company">TON — Águila de los Andes</h2>
            <p className="team-school">IES San Román / José Ignacio Miranda — Juliaca</p>
            <p className="team-advisor">Docente Asesor: <strong>Félix Vilca Choque</strong></p>
          </div>

          <div className="team-grid">
            {visibleTeam.map((member) => (
              <div className="team-card" key={member.id}>
                <div className="team-avatar">
                  {member.photo ? (
                    <img src={member.photo} alt={member.name} style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
                  ) : (
                    member.name.charAt(0)
                  )}
                </div>
                <div>
                  <h4 className="team-name">{member.name}</h4>
                  <p className="team-role">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '1.4rem' }}>🌿</span>
              <span className="footer-title">INMUNOGUMMIS</span>
            </div>
            <p className="footer-sub">
              Proyecto Escolar · Crea y Emprende 2026 · IES San Román (Juliaca)
            </p>
          </div>

          <div className="footer-links">
            <button onClick={() => onNavigate('landing')}>Inicio</button>
            <button onClick={() => onNavigateSection('producto')}>Producto</button>
            <button onClick={() => onNavigateSection('ingredientes')}>Ingredientes</button>
            <button onClick={() => onNavigate('surveys')}>Encuestas</button>
            <button onClick={() => onNavigate('open')}>INMUNOGUMMIS OPEN</button>
            <button onClick={() => onNavigate('community')}>Comunidad</button>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 TON — Águila de los Andes. Todos los derechos reservados.</span>
          <button className="btn-admin-link" onClick={() => onNavigate('admin')}>
            🔐 Panel de Administración
          </button>
        </div>
      </footer>
    </div>
  );
}
