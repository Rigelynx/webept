import { useState } from 'react';

export default function SurveyViewer({ surveys, responses, onResponsesChange }) {
  const [selectedSurvey, setSelectedSurvey] = useState(null);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [showToast, setShowToast] = useState('');

  const publishedSurveys = surveys.filter((s) => s.status === 'published');

  const toast = (msg) => {
    setShowToast(msg);
    setTimeout(() => setShowToast(''), 3000);
  };

  const handleSelect = (survey) => {
    setSelectedSurvey(survey);
    setAnswers({});
    setSubmitted(false);
  };

  const setAnswer = (qId, value) => {
    setAnswers((prev) => ({ ...prev, [qId]: value }));
  };

  const handleCheckbox = (qId, option) => {
    const current = answers[qId] || [];
    if (current.includes(option)) {
      setAnswer(qId, current.filter((o) => o !== option));
    } else {
      setAnswer(qId, [...current, option]);
    }
  };

  const answeredCount = selectedSurvey
    ? selectedSurvey.questions.filter((q) => {
        const a = answers[q.id];
        if (Array.isArray(a)) return a.length > 0;
        return a !== undefined && a !== '';
      }).length
    : 0;

  const progress = selectedSurvey ? (answeredCount / selectedSurvey.questions.length) * 100 : 0;

  const handleSubmit = () => {
    // Validate required
    for (const q of selectedSurvey.questions) {
      if (q.required) {
        const a = answers[q.id];
        if (a === undefined || a === '' || (Array.isArray(a) && a.length === 0)) {
          toast(`⚠️ La pregunta "${q.text}" es obligatoria`);
          return;
        }
      }
    }

    const newResponse = {
      surveyId: selectedSurvey.id,
      answers: { ...answers },
      submittedAt: new Date().toISOString(),
    };

    onResponsesChange([...responses, newResponse]);
    setSubmitted(true);
    toast('✅ ¡Respuestas enviadas correctamente!');
  };

  // -- Survey list --
  if (!selectedSurvey) {
    return (
      <div className="survey-page page-content">
        <div className="survey-header">
          <h1>📋 Responder Encuestas</h1>
          <p>Selecciona una encuesta publicada para responder</p>
        </div>

        {publishedSurveys.length === 0 ? (
          <div className="empty-state glass-card">
            <span className="emoji">📭</span>
            <h3>No hay encuestas disponibles</h3>
            <p>Las encuestas publicadas aparecerán aquí</p>
          </div>
        ) : (
          <div className="survey-list">
            {publishedSurveys.map((survey) => (
              <div className="glass-card survey-item" key={survey.id} onClick={() => handleSelect(survey)}>
                <div className="survey-item-info">
                  <h3>{survey.title}</h3>
                  <p>{survey.questions.length} pregunta(s) • {survey.description || 'Sin descripción'}</p>
                </div>
                <button className="btn btn-sm btn-primary">Responder →</button>
              </div>
            ))}
          </div>
        )}

        {showToast && <div className="toast">{showToast}</div>}
      </div>
    );
  }

  // -- Submitted state --
  if (submitted) {
    return (
      <div className="survey-page page-content">
        <div className="empty-state glass-card fade-in" style={{ padding: '4rem 2rem' }}>
          <span className="emoji">🎉</span>
          <h3>¡Gracias por tu respuesta!</h3>
          <p style={{ marginBottom: '1.5rem' }}>Tus datos han sido guardados correctamente.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-secondary" onClick={() => { setSelectedSurvey(null); setSubmitted(false); }}>
              ← Volver a Encuestas
            </button>
          </div>
        </div>
      </div>
    );
  }

  // -- Survey form --
  return (
    <div className="survey-page page-content">
      <div className="survey-header">
        <h1>{selectedSurvey.title}</h1>
        {selectedSurvey.description && <p>{selectedSurvey.description}</p>}
      </div>

      <div className="progress-bar-wrapper">
        <div className="label">
          <span>Progreso</span>
          <span>{answeredCount}/{selectedSurvey.questions.length}</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="viewer-section">
        {selectedSurvey.questions.map((q, index) => (
          <div className="glass-card viewer-question" key={q.id}>
            <h3>
              <span style={{ color: 'var(--green-primary)', fontFamily: 'var(--font-display)', fontSize: '0.85rem', marginRight: '0.4rem' }}>
                P{index + 1}
              </span>
              {q.text || 'Pregunta sin texto'}
              {q.required && <span className="required-mark"> *</span>}
            </h3>

            {q.type === 'text' && (
              <textarea
                placeholder="Escribe tu respuesta aquí..."
                value={answers[q.id] || ''}
                onChange={(e) => setAnswer(q.id, e.target.value)}
              />
            )}

            {q.type === 'radio' && (
              <div className="radio-group">
                {(q.options || []).map((opt, i) => (
                  <label className={`radio-option ${answers[q.id] === opt ? 'selected' : ''}`} key={i}>
                    <input
                      type="radio"
                      name={`q-${q.id}`}
                      checked={answers[q.id] === opt}
                      onChange={() => setAnswer(q.id, opt)}
                    />
                    {opt}
                  </label>
                ))}
              </div>
            )}

            {q.type === 'checkbox' && (
              <div className="checkbox-group">
                {(q.options || []).map((opt, i) => (
                  <label className={`checkbox-option ${(answers[q.id] || []).includes(opt) ? 'selected' : ''}`} key={i}>
                    <input
                      type="checkbox"
                      checked={(answers[q.id] || []).includes(opt)}
                      onChange={() => handleCheckbox(q.id, opt)}
                    />
                    {opt}
                  </label>
                ))}
              </div>
            )}

            {q.type === 'scale' && (
              <div className="scale-group">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    className={`scale-btn ${answers[q.id] === n ? 'selected' : ''}`}
                    onClick={() => setAnswer(q.id, n)}
                  >
                    {n}
                  </button>
                ))}
              </div>
            )}

            {q.type === 'yesno' && (
              <div className="yesno-group">
                <button
                  className={`yesno-btn ${answers[q.id] === 'Sí' ? 'selected yes' : ''}`}
                  onClick={() => setAnswer(q.id, 'Sí')}
                >
                  👍 Sí
                </button>
                <button
                  className={`yesno-btn ${answers[q.id] === 'No' ? 'selected no' : ''}`}
                  onClick={() => setAnswer(q.id, 'No')}
                >
                  👎 No
                </button>
              </div>
            )}
          </div>
        ))}

        <div className="builder-actions">
          <button className="btn btn-primary" onClick={handleSubmit}>
            🚀 Enviar Respuestas
          </button>
          <button className="btn btn-secondary" onClick={() => setSelectedSurvey(null)}>
            ← Volver
          </button>
        </div>
      </div>

      {showToast && <div className="toast">{showToast}</div>}
    </div>
  );
}
