import { useState } from 'react';

export default function SurveyResults({ surveys, responses, onNavigate }) {
  const allSurveys = surveys.filter((s) => s.questions.length > 0);
  const [selectedId, setSelectedId] = useState(null);

  const getResponsesFor = (surveyId) => responses.filter((r) => r.surveyId === surveyId);

  const getQuestionStats = (survey, question) => {
    const surveyResponses = getResponsesFor(survey.id);
    const answers = surveyResponses.map((r) => r.answers[question.id]).filter((a) => a !== undefined);

    if (question.type === 'text') {
      return { type: 'text', answers };
    }

    if (question.type === 'radio' || question.type === 'yesno') {
      const counts = {};
      answers.forEach((a) => { counts[a] = (counts[a] || 0) + 1; });
      return { type: 'bar', counts, total: answers.length };
    }

    if (question.type === 'checkbox') {
      const counts = {};
      answers.forEach((arr) => {
        if (Array.isArray(arr)) arr.forEach((a) => { counts[a] = (counts[a] || 0) + 1; });
      });
      return { type: 'bar', counts, total: answers.length };
    }

    if (question.type === 'scale') {
      const counts = {};
      [1, 2, 3, 4, 5].forEach((n) => { counts[n] = 0; });
      answers.forEach((a) => { counts[a] = (counts[a] || 0) + 1; });
      const avg = answers.length > 0
        ? (answers.reduce((sum, v) => sum + v, 0) / answers.length).toFixed(1)
        : 0;
      return { type: 'bar', counts, total: answers.length, average: avg };
    }

    return { type: 'empty' };
  };

  const exportResults = (survey) => {
    const surveyResponses = getResponsesFor(survey.id);
    const data = {
      survey: { title: survey.title, description: survey.description },
      totalResponses: surveyResponses.length,
      responses: surveyResponses,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `resultados-${survey.title.replace(/\s+/g, '-').toLowerCase()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportCSV = (survey) => {
    const surveyResponses = getResponsesFor(survey.id);
    if (surveyResponses.length === 0) return;

    const headers = ['Fecha', ...survey.questions.map((q, i) => `P${i + 1}: ${q.text}`)];
    const rows = surveyResponses.map(r => {
      const date = new Date(r.submittedAt).toLocaleString('es');
      const answers = survey.questions.map(q => {
        const a = r.answers[q.id];
        if (Array.isArray(a)) return a.join('; ');
        return a !== undefined ? String(a) : '';
      });
      return [date, ...answers];
    });

    const csvContent = [headers, ...rows]
      .map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');

    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `resultados-${survey.title.replace(/\s+/g, '-').toLowerCase()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  /* Build analysis text and navigate to AI */
  const analyzeWithAI = (survey) => {
    const surveyResponses = getResponsesFor(survey.id);
    let text = `Analiza los resultados de mi encuesta "${survey.title}":\n\n`;
    text += `Total de respuestas: ${surveyResponses.length}\n\n`;

    survey.questions.forEach((q, qi) => {
      text += `P${qi + 1}: ${q.text}\n`;
      const answers = surveyResponses.map(r => r.answers[q.id]).filter(Boolean);

      if (q.type === 'text') {
        text += `Respuestas: ${answers.map(a => `"${a}"`).join(', ')}\n`;
      } else if (q.type === 'radio' || q.type === 'yesno') {
        const counts = {};
        answers.forEach(a => { counts[a] = (counts[a] || 0) + 1; });
        Object.entries(counts).forEach(([opt, count]) => {
          text += `  ${opt}: ${count} (${((count / answers.length) * 100).toFixed(0)}%)\n`;
        });
      } else if (q.type === 'scale') {
        const avg = answers.length > 0 ? (answers.reduce((s, v) => s + v, 0) / answers.length).toFixed(1) : 0;
        text += `  Promedio: ${avg}/5\n`;
      } else if (q.type === 'checkbox') {
        const counts = {};
        answers.forEach(arr => {
          if (Array.isArray(arr)) arr.forEach(a => { counts[a] = (counts[a] || 0) + 1; });
        });
        Object.entries(counts).forEach(([opt, count]) => {
          text += `  ${opt}: ${count}\n`;
        });
      }
      text += '\n';
    });

    text += 'Dame: 1) Resumen general, 2) Tendencias, 3) Puntos de mejora, 4) Recomendaciones.';

    // Save the prompt to localStorage so AIChat can pick it up
    try {
      localStorage.setItem('ept-ai-pending-prompt', text);
    } catch (e) { /* ignore */ }

    onNavigate('ai');
  };

  // Total stats across all surveys
  const totalResponses = responses.length;
  const totalSurveys = allSurveys.length;

  const selectedSurvey = selectedId ? allSurveys.find(s => s.id === selectedId) : null;

  return (
    <div className="results-page page-content">
      <div className="survey-header">
        <h1>Resultados</h1>
        <p>Visualiza los datos recopilados de tus encuestas</p>
      </div>

      {/* Global stats */}
      <div className="results-summary" style={{ marginBottom: '2rem' }}>
        <div className="glass-card summary-card">
          <div className="number">{totalSurveys}</div>
          <div className="label">Encuestas</div>
        </div>
        <div className="glass-card summary-card">
          <div className="number">{totalResponses}</div>
          <div className="label">Respuestas totales</div>
        </div>
        <div className="glass-card summary-card">
          <div className="number">
            {totalResponses > 0
              ? new Date(responses[responses.length - 1].submittedAt).toLocaleDateString('es')
              : '—'}
          </div>
          <div className="label">Última actividad</div>
        </div>
      </div>

      {allSurveys.length === 0 ? (
        <div className="empty-state glass-card">
          <span className="emoji">📭</span>
          <h3>Sin encuestas creadas</h3>
          <p>Crea y publica una encuesta para ver resultados aquí</p>
        </div>
      ) : (
        <>
          {/* Survey selector tabs */}
          <div className="results-tabs">
            {allSurveys.map((s) => {
              const count = getResponsesFor(s.id).length;
              return (
                <button
                  key={s.id}
                  className={`results-tab ${selectedId === s.id ? 'active' : ''}`}
                  onClick={() => setSelectedId(selectedId === s.id ? null : s.id)}
                >
                  <span className="results-tab-title">{s.title}</span>
                  <span className="results-tab-badge">
                    {count} {count === 1 ? 'respuesta' : 'respuestas'}
                  </span>
                  <span className={`survey-status ${s.status}`} style={{ marginLeft: '0.3rem' }}>
                    {s.status === 'published' ? 'Pub' : 'Borr'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* No survey selected */}
          {!selectedSurvey && (
            <div className="empty-state glass-card" style={{ padding: '2.5rem' }}>
              <span className="emoji">👆</span>
              <h3>Selecciona una encuesta</h3>
              <p>Haz clic en una encuesta arriba para ver sus resultados detallados</p>
            </div>
          )}

          {/* Selected survey results */}
          {selectedSurvey && (() => {
            const surveyResponses = getResponsesFor(selectedSurvey.id);
            return (
              <div style={{ animation: 'fadeInUp 0.4s ease-out' }}>
                {/* Survey header with actions */}
                <div className="glass-card" style={{ marginBottom: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                    <div>
                      <h2 style={{ fontFamily: 'var(--font-body)', fontSize: '1.3rem', marginBottom: '0.3rem' }}>
                        {selectedSurvey.title}
                      </h2>
                      <p style={{ color: 'var(--star-dim)', fontSize: '0.9rem' }}>
                        {selectedSurvey.description || 'Sin descripción'} · {surveyResponses.length} respuesta(s)
                      </p>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      {surveyResponses.length > 0 && (
                        <button className="btn btn-sm btn-primary" onClick={() => analyzeWithAI(selectedSurvey)}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2a4 4 0 0 1 4 4v2H8V6a4 4 0 0 1 4-4z"/><rect x="3" y="8" width="18" height="14" rx="3"/></svg>
                          Analizar con IA
                        </button>
                      )}
                      <button className="btn btn-sm btn-secondary" onClick={() => exportCSV(selectedSurvey)}>
                        CSV
                      </button>
                      <button className="btn btn-sm btn-secondary" onClick={() => exportResults(selectedSurvey)}>
                        JSON
                      </button>
                    </div>
                  </div>
                </div>

                {/* Per-survey stats */}
                <div className="results-summary">
                  <div className="glass-card summary-card">
                    <div className="number">{surveyResponses.length}</div>
                    <div className="label">Respuestas</div>
                  </div>
                  <div className="glass-card summary-card">
                    <div className="number">{selectedSurvey.questions.length}</div>
                    <div className="label">Preguntas</div>
                  </div>
                  <div className="glass-card summary-card">
                    <div className="number">
                      {surveyResponses.length > 0
                        ? new Date(surveyResponses[surveyResponses.length - 1].submittedAt).toLocaleDateString('es')
                        : '—'}
                    </div>
                    <div className="label">Última respuesta</div>
                  </div>
                </div>

                {/* Questions & answers */}
                {surveyResponses.length === 0 ? (
                  <div className="empty-state glass-card" style={{ padding: '2rem' }}>
                    <p>Aún no hay respuestas para esta encuesta.</p>
                  </div>
                ) : (
                  selectedSurvey.questions.map((q, qi) => {
                    const stats = getQuestionStats(selectedSurvey, q);
                    return (
                      <div className="glass-card result-question" key={q.id}>
                        <h3>
                          <span style={{ color: 'var(--nebula-purple-light)', marginRight: '0.5rem' }}>P{qi + 1}.</span>
                          {q.text}
                        </h3>

                        {stats.type === 'bar' && (
                          <>
                            {stats.average && (
                              <p style={{ color: 'var(--stellar-cyan)', marginBottom: '1rem', fontSize: '0.9rem' }}>
                                Promedio: {stats.average}/5
                              </p>
                            )}
                            <div className="bar-chart">
                              {Object.entries(stats.counts).map(([label, count]) => {
                                const pct = stats.total > 0 ? ((count / stats.total) * 100).toFixed(0) : 0;
                                return (
                                  <div className="bar-row" key={label}>
                                    <span className="bar-label">{label}</span>
                                    <div className="bar-track">
                                      <div className="bar-fill" style={{ width: `${Math.max(pct, 5)}%` }}>
                                        <span>{count} ({pct}%)</span>
                                      </div>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </>
                        )}

                        {stats.type === 'text' && (
                          <div className="text-responses">
                            {stats.answers.map((a, i) => (
                              <div className="text-response-item" key={i}>"{a}"</div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            );
          })()}
        </>
      )}
    </div>
  );
}
