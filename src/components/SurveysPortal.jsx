import { useState } from 'react';
import SurveyViewer from './SurveyViewer';
import SurveyResults from './SurveyResults';
import SurveyBuilder from './SurveyBuilder';

export default function SurveysPortal({
  surveys,
  onSurveysChange,
  responses,
  onResponsesChange,
  onNavigate,
}) {
  const [subTab, setSubTab] = useState('viewer');

  return (
    <div className="page-content">
      <div className="section-header" style={{ marginBottom: '2rem' }}>
        <span className="section-badge">Participación Ciudadana</span>
        <h1 className="section-title">Encuestas INMUNOGUMMIS</h1>
        <p className="section-subtitle">
          Tus respuestas nos ayudan a evaluar sabores, consistencia, envases y aceptación en el mercado real.
        </p>

        {/* Sub Navigation */}
        <div
          style={{
            display: 'inline-flex',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-full)',
            padding: '0.35rem',
            marginTop: '1.5rem',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <button
            className={`btn btn-sm ${subTab === 'viewer' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ borderRadius: 'var(--radius-full)', border: 'none' }}
            onClick={() => setSubTab('viewer')}
          >
            📋 Responder Encuestas
          </button>
          <button
            className={`btn btn-sm ${subTab === 'results' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ borderRadius: 'var(--radius-full)', border: 'none' }}
            onClick={() => setSubTab('results')}
          >
            📊 Ver Resultados ({responses.length})
          </button>
          <button
            className={`btn btn-sm ${subTab === 'builder' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ borderRadius: 'var(--radius-full)', border: 'none' }}
            onClick={() => setSubTab('builder')}
          >
            ➕ Diseñar Encuesta
          </button>
        </div>
      </div>

      {subTab === 'viewer' && (
        <SurveyViewer
          surveys={surveys}
          responses={responses}
          onResponsesChange={onResponsesChange}
        />
      )}

      {subTab === 'results' && (
        <SurveyResults
          surveys={surveys}
          responses={responses}
          onNavigate={onNavigate}
        />
      )}

      {subTab === 'builder' && (
        <SurveyBuilder
          surveys={surveys}
          onSurveysChange={onSurveysChange}
          onNavigate={onNavigate}
        />
      )}
    </div>
  );
}
