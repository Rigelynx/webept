import { useState } from 'react';

const QUESTION_TYPES = [
  { value: 'text', label: '📝 Texto libre' },
  { value: 'radio', label: '⭕ Opción única' },
  { value: 'checkbox', label: '☑️ Opción múltiple' },
  { value: 'scale', label: '⭐ Escala (1-5)' },
  { value: 'yesno', label: '📊 Sí / No' },
];

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function createEmptyQuestion() {
  return {
    id: generateId(),
    type: 'radio',
    text: '',
    required: false,
    options: ['Opción 1', 'Opción 2'],
  };
}

function createEmptySurvey() {
  return {
    id: generateId(),
    title: '',
    description: '',
    status: 'draft',
    questions: [],
    createdAt: new Date().toISOString(),
  };
}

const SURVEY_TEMPLATES = [
  {
    name: 'Satisfacción del Producto',
    desc: 'Evalúa qué tan satisfechos están tus usuarios',
    icon: '⭐',
    survey: {
      title: 'Encuesta de Satisfacción',
      description: 'Queremos saber tu opinión sobre nuestro producto para seguir mejorando.',
      questions: [
        { id: 't1', type: 'scale', text: '¿Qué tan satisfecho estás con el producto en general?', required: true, options: [] },
        { id: 't2', type: 'radio', text: '¿Recomendarías este producto a un amigo?', required: true, options: ['Definitivamente sí', 'Probablemente sí', 'No estoy seguro', 'Probablemente no', 'Definitivamente no'] },
        { id: 't3', type: 'checkbox', text: '¿Qué aspectos te gustan más?', required: false, options: ['Diseño', 'Facilidad de uso', 'Precio', 'Calidad', 'Soporte'] },
        { id: 't4', type: 'yesno', text: '¿Volverías a comprar/usar este producto?', required: true, options: [] },
        { id: 't5', type: 'text', text: '¿Qué mejorarías del producto?', required: false, options: [] },
      ],
    },
  },
  {
    name: 'Investigación de Mercado',
    desc: 'Conoce las necesidades de tu público objetivo',
    icon: '📊',
    survey: {
      title: 'Investigación de Mercado',
      description: 'Ayúdanos a entender mejor las necesidades del mercado.',
      questions: [
        { id: 'm1', type: 'radio', text: '¿A qué rango de edad perteneces?', required: true, options: ['18-24', '25-34', '35-44', '45-54', '55+'] },
        { id: 'm2', type: 'radio', text: '¿Con qué frecuencia usas productos similares?', required: true, options: ['Diariamente', 'Varias veces por semana', 'Una vez por semana', 'Ocasionalmente', 'Nunca'] },
        { id: 'm3', type: 'checkbox', text: '¿Qué factores son más importantes al elegir un producto?', required: true, options: ['Precio', 'Calidad', 'Marca', 'Reseñas', 'Innovación', 'Diseño'] },
        { id: 'm4', type: 'scale', text: '¿Qué tan interesado estarías en un producto así?', required: true, options: [] },
        { id: 'm5', type: 'text', text: '¿Qué problema te gustaría que este producto resolviera?', required: false, options: [] },
      ],
    },
  },
  {
    name: 'Feedback de Evento',
    desc: 'Recoge opiniones después de un evento o presentación',
    icon: '🎤',
    survey: {
      title: 'Feedback del Evento',
      description: 'Tu opinión nos ayuda a mejorar futuros eventos.',
      questions: [
        { id: 'e1', type: 'scale', text: '¿Cómo calificarías el evento en general?', required: true, options: [] },
        { id: 'e2', type: 'radio', text: '¿La duración del evento fue adecuada?', required: true, options: ['Muy corto', 'Un poco corto', 'Perfecto', 'Un poco largo', 'Muy largo'] },
        { id: 'e3', type: 'scale', text: '¿Qué tan útil fue el contenido presentado?', required: true, options: [] },
        { id: 'e4', type: 'yesno', text: '¿Asistirías a un evento similar en el futuro?', required: true, options: [] },
        { id: 'e5', type: 'text', text: '¿Qué temas te gustaría ver en próximos eventos?', required: false, options: [] },
      ],
    },
  },
];

export default function SurveyBuilder({ surveys, onSurveysChange, onNavigate }) {
  const [editingSurvey, setEditingSurvey] = useState(null);
  const [showToast, setShowToast] = useState('');

  const toast = (msg) => {
    setShowToast(msg);
    setTimeout(() => setShowToast(''), 3000);
  };

  const handleNewSurvey = () => {
    setEditingSurvey(createEmptySurvey());
  };

  const useTemplate = (template) => {
    const survey = {
      ...createEmptySurvey(),
      title: template.survey.title,
      description: template.survey.description,
      questions: template.survey.questions.map(q => ({ ...q, id: generateId() })),
    };
    setEditingSurvey(survey);
    toast('Plantilla cargada — personalízala a tu gusto');
  };

  const handleSaveSurvey = () => {
    if (!editingSurvey.title.trim()) {
      toast('⚠️ Agrega un título a la encuesta');
      return;
    }
    if (editingSurvey.questions.length === 0) {
      toast('⚠️ Agrega al menos una pregunta');
      return;
    }

    const existing = surveys.findIndex((s) => s.id === editingSurvey.id);
    let updated;
    if (existing >= 0) {
      updated = [...surveys];
      updated[existing] = editingSurvey;
    } else {
      updated = [...surveys, editingSurvey];
    }
    onSurveysChange(updated);
    setEditingSurvey(null);
    toast('✅ Encuesta guardada correctamente');
  };

  const handleDeleteSurvey = (id) => {
    onSurveysChange(surveys.filter((s) => s.id !== id));
    toast('🗑️ Encuesta eliminada');
  };

  const handlePublish = (id) => {
    const updated = surveys.map((s) =>
      s.id === id ? { ...s, status: s.status === 'published' ? 'draft' : 'published' } : s
    );
    onSurveysChange(updated);
    toast('🚀 Estado actualizado');
  };

  const addQuestion = () => {
    setEditingSurvey({
      ...editingSurvey,
      questions: [...editingSurvey.questions, createEmptyQuestion()],
    });
  };

  const updateQuestion = (qId, updates) => {
    setEditingSurvey({
      ...editingSurvey,
      questions: editingSurvey.questions.map((q) =>
        q.id === qId ? { ...q, ...updates } : q
      ),
    });
  };

  const removeQuestion = (qId) => {
    setEditingSurvey({
      ...editingSurvey,
      questions: editingSurvey.questions.filter((q) => q.id !== qId),
    });
  };

  const moveQuestion = (index, dir) => {
    const qs = [...editingSurvey.questions];
    const newIndex = index + dir;
    if (newIndex < 0 || newIndex >= qs.length) return;
    [qs[index], qs[newIndex]] = [qs[newIndex], qs[index]];
    setEditingSurvey({ ...editingSurvey, questions: qs });
  };

  const addOption = (qId) => {
    const q = editingSurvey.questions.find((q) => q.id === qId);
    updateQuestion(qId, { options: [...(q.options || []), `Opción ${(q.options?.length || 0) + 1}`] });
  };

  const updateOption = (qId, optIndex, value) => {
    const q = editingSurvey.questions.find((q) => q.id === qId);
    const opts = [...q.options];
    opts[optIndex] = value;
    updateQuestion(qId, { options: opts });
  };

  const removeOption = (qId, optIndex) => {
    const q = editingSurvey.questions.find((q) => q.id === qId);
    updateQuestion(qId, { options: q.options.filter((_, i) => i !== optIndex) });
  };

  // -- Render: Survey List --
  if (!editingSurvey) {
    return (
      <div className="survey-page page-content">
        <div className="survey-header">
          <h1>Constructor de Encuestas</h1>
          <p>Crea encuestas profesionales para recopilar datos</p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
          <button className="btn btn-primary" onClick={handleNewSurvey}>
            + Nueva Encuesta
          </button>
        </div>

        {/* Templates — siempre visibles */}
        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', marginBottom: '1rem', color: 'var(--star-dim)' }}>
            Usar plantilla:
          </h3>
          <div className="features-grid">
            {SURVEY_TEMPLATES.map((t, i) => (
              <div className="glass-card" key={i} style={{ padding: '1.5rem', cursor: 'pointer', textAlign: 'center' }} onClick={() => useTemplate(t)}>
                <span style={{ fontSize: '2rem', display: 'block', marginBottom: '0.5rem' }}>{t.icon}</span>
                <h4 style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', marginBottom: '0.3rem' }}>{t.name}</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--star-dim)' }}>{t.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {surveys.length === 0 ? (
          <div className="empty-state glass-card">
            <span className="emoji">📭</span>
            <h3>No hay encuestas todavía</h3>
            <p>Crea tu primera encuesta profesional</p>
          </div>
        ) : (
          <div className="survey-list">
            {surveys.map((survey) => (
              <div className="glass-card survey-item" key={survey.id}>
                <div className="survey-item-info">
                  <h3>{survey.title}</h3>
                  <p>{survey.questions.length} pregunta(s) • {survey.description || 'Sin descripción'}</p>
                </div>
                <div className="survey-item-actions">
                  <span className={`survey-status ${survey.status}`}>
                    {survey.status === 'published' ? '🟢 Publicada' : '🟡 Borrador'}
                  </span>
                  <button className="btn btn-sm btn-secondary" onClick={() => handlePublish(survey.id)}>
                    {survey.status === 'published' ? '⏸️' : '🚀'}
                  </button>
                  <button className="btn btn-sm btn-secondary" onClick={() => setEditingSurvey({ ...survey })}>
                    ✏️
                  </button>
                  <button className="btn btn-sm btn-danger" onClick={() => handleDeleteSurvey(survey.id)}>
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {showToast && <div className="toast">{showToast}</div>}
      </div>
    );
  }

  // -- Render: Survey Editor --
  return (
    <div className="survey-page page-content">
      <div className="survey-header">
        <h1>{editingSurvey.id && surveys.find((s) => s.id === editingSurvey.id) ? '✏️ Editar Encuesta' : '✨ Nueva Encuesta'}</h1>
      </div>

      <div className="builder-form glass-card">
        <div className="form-group">
          <label>Título de la Encuesta</label>
          <input
            type="text"
            placeholder="Ej: Encuesta de Satisfacción del Producto"
            value={editingSurvey.title}
            onChange={(e) => setEditingSurvey({ ...editingSurvey, title: e.target.value })}
          />
        </div>
        <div className="form-group">
          <label>Descripción (opcional)</label>
          <textarea
            placeholder="Describe brevemente el propósito de esta encuesta..."
            value={editingSurvey.description}
            onChange={(e) => setEditingSurvey({ ...editingSurvey, description: e.target.value })}
          />
        </div>

        <h3 style={{ marginBottom: '1rem', fontFamily: 'var(--font-body)' }}>
          Preguntas ({editingSurvey.questions.length})
        </h3>

        {editingSurvey.questions.map((q, index) => (
          <div className="question-card glass-card" key={q.id}>
            <div className="question-card-header">
              <span className="question-number">P{index + 1}</span>
              <select
                value={q.type}
                onChange={(e) => updateQuestion(q.id, { type: e.target.value })}
                style={{ width: 'auto', flex: 1 }}
              >
                {QUESTION_TYPES.map((t) => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
              <div className="question-card-actions">
                <button className="btn-icon" onClick={() => moveQuestion(index, -1)} disabled={index === 0}>▲</button>
                <button className="btn-icon" onClick={() => moveQuestion(index, 1)} disabled={index === editingSurvey.questions.length - 1}>▼</button>
                <button className="btn-icon" onClick={() => removeQuestion(q.id)} style={{ color: 'var(--danger-red)' }}>✕</button>
              </div>
            </div>

            <div className="form-group">
              <input
                type="text"
                placeholder="Escribe la pregunta..."
                value={q.text}
                onChange={(e) => updateQuestion(q.id, { text: e.target.value })}
              />
            </div>

            {(q.type === 'radio' || q.type === 'checkbox') && (
              <div>
                {(q.options || []).map((opt, optI) => (
                  <div className="option-item" key={optI}>
                    <span style={{ color: 'var(--star-dim)', fontSize: '0.8rem' }}>
                      {q.type === 'radio' ? '⭕' : '☑️'}
                    </span>
                    <input
                      type="text"
                      value={opt}
                      onChange={(e) => updateOption(q.id, optI, e.target.value)}
                      placeholder={`Opción ${optI + 1}`}
                    />
                    <button className="btn-icon" onClick={() => removeOption(q.id, optI)} style={{ color: 'var(--danger-red)' }}>✕</button>
                  </div>
                ))}
                <button className="add-option-btn" onClick={() => addOption(q.id)}>
                  ➕ Agregar opción
                </button>
              </div>
            )}

            <label className="required-toggle">
              <input
                type="checkbox"
                checked={q.required}
                onChange={(e) => updateQuestion(q.id, { required: e.target.checked })}
              />
              Obligatoria
            </label>
          </div>
        ))}

        <button className="btn btn-secondary" onClick={addQuestion} style={{ width: '100%', marginTop: '0.5rem' }}>
          ➕ Agregar Pregunta
        </button>

        <div className="builder-actions">
          <button className="btn btn-primary" onClick={handleSaveSurvey}>
            💾 Guardar Encuesta
          </button>
          <button className="btn btn-secondary" onClick={() => setEditingSurvey(null)}>
            ← Volver
          </button>
        </div>
      </div>

      {showToast && <div className="toast">{showToast}</div>}
    </div>
  );
}
