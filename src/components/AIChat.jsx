import { useState, useRef, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const AI_PROVIDERS = [
  { value: 'openai', label: 'OpenAI (GPT)', endpoint: 'https://api.openai.com/v1/chat/completions', model: 'gpt-3.5-turbo' },
  { value: 'google', label: 'Google Gemini', endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent', model: 'gemini-pro' },
  { value: 'anthropic', label: 'Anthropic (Claude)', endpoint: 'https://api.anthropic.com/v1/messages', model: 'claude-3-haiku-20240307' },
  { value: 'custom', label: 'Personalizado', endpoint: '', model: '' },
];

const PROMPT_TEMPLATES = [
  {
    label: 'Generar preguntas',
    icon: '📝',
    prompt: 'Genera 5 preguntas profesionales para una encuesta sobre [tema]. Incluye diferentes tipos: opción múltiple, escala del 1-5 y preguntas abiertas.',
  },
  {
    label: 'Analizar resultados',
    icon: '📊',
    prompt: 'Analiza los siguientes resultados de encuesta y dame conclusiones clave, tendencias y recomendaciones:\n\n[pega los resultados aquí]',
  },
  {
    label: 'Mejorar encuesta',
    icon: '✨',
    prompt: 'Tengo esta encuesta y quiero mejorarla. Sugiere cambios para hacerla más efectiva, clara y profesional:\n\n[describe tu encuesta aquí]',
  },
  {
    label: 'Resumir datos',
    icon: '📋',
    prompt: 'Resume los siguientes datos de forma clara y concisa para presentarlos a mi equipo:\n\n[pega los datos aquí]',
  },
  {
    label: 'Ideas de proyecto',
    icon: '💡',
    prompt: 'Dame 5 ideas innovadoras para un proyecto de emprendimiento tecnológico enfocado en [área]. Incluye nombre, descripción y público objetivo.',
  },
  {
    label: 'Redactar informe',
    icon: '📄',
    prompt: 'Ayúdame a redactar un informe profesional basado en los resultados de mi investigación sobre [tema]. Estructura: introducción, metodología, resultados, conclusiones.',
  },
];

/* Simple markdown-like renderer */
function renderMarkdown(text) {
  if (!text) return '';
  let html = text
    // Code blocks
    .replace(/```(\w*)\n([\s\S]*?)```/g, '<pre class="ai-code-block"><code>$2</code></pre>')
    // Inline code
    .replace(/`([^`]+)`/g, '<code class="ai-inline-code">$1</code>')
    // Bold
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    // Italic
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    // Headers
    .replace(/^### (.+)$/gm, '<h4 class="ai-h4">$1</h4>')
    .replace(/^## (.+)$/gm, '<h3 class="ai-h3">$1</h3>')
    .replace(/^# (.+)$/gm, '<h2 class="ai-h2">$1</h2>')
    // Unordered lists
    .replace(/^[•\-\*] (.+)$/gm, '<li>$1</li>')
    // Ordered lists
    .replace(/^\d+\. (.+)$/gm, '<li>$1</li>')
    // Line breaks
    .replace(/\n/g, '<br/>');

  // Wrap consecutive <li> in <ul>
  html = html.replace(/((?:<li>.*?<\/li><br\/>?)+)/g, '<ul class="ai-list">$1</ul>');
  html = html.replace(/<ul class="ai-list">(.*?)<\/ul>/gs, (match, inner) => {
    return '<ul class="ai-list">' + inner.replace(/<br\/?>/g, '') + '</ul>';
  });

  return html;
}

export default function AIChat({ surveys, responses }) {
  const [apiKey, setApiKey] = useLocalStorage('ept-ai-key', '');
  const [provider, setProvider] = useLocalStorage('ept-ai-provider', 'openai');
  const [customEndpoint, setCustomEndpoint] = useLocalStorage('ept-ai-custom-endpoint', '');
  const [customModel, setCustomModel] = useLocalStorage('ept-ai-custom-model', '');
  const [unlocked, setUnlocked] = useLocalStorage('ept-ai-unlocked', false);
  const [messages, setMessages] = useLocalStorage('ept-ai-messages', [
    { role: 'assistant', content: '¡Hola! Soy tu asistente IA. Puedo ayudarte a crear preguntas para encuestas, analizar resultados, generar ideas y mucho más. Usa las plantillas de abajo o simplemente escribe tu pregunta.' },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(-1);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Check for pending prompt from Results page
  useEffect(() => {
    try {
      const pending = localStorage.getItem('ept-ai-pending-prompt');
      if (pending) {
        setInput(pending);
        localStorage.removeItem('ept-ai-pending-prompt');
      }
    } catch (e) { /* ignore */ }
  }, []);

  const handleUnlock = () => {
    if (!apiKey.trim()) return;
    setUnlocked(true);
  };

  const handleDisconnect = () => {
    setUnlocked(false);
    setApiKey('');
  };

  const clearChat = () => {
    setMessages([
      { role: 'assistant', content: 'Chat limpiado. ¿En qué puedo ayudarte?' },
    ]);
  };

  const copyMessage = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(-1), 2000);
  };

  const getProviderConfig = () => {
    if (provider === 'custom') {
      return { endpoint: customEndpoint, model: customModel };
    }
    return AI_PROVIDERS.find((p) => p.value === provider);
  };

  /* Build context about surveys for the AI */
  const buildSurveyContext = () => {
    if (!surveys || surveys.length === 0) return '';

    const published = surveys.filter(s => s.status === 'published');
    if (published.length === 0) return '';

    let context = '\n\n[Contexto: El usuario tiene estas encuestas]\n';
    published.forEach(s => {
      const surveyResponses = responses?.filter(r => r.surveyId === s.id) || [];
      context += `- "${s.title}" (${s.questions.length} preguntas, ${surveyResponses.length} respuestas)\n`;
    });
    return context;
  };

  const analyzeWithAI = () => {
    if (!surveys || surveys.length === 0) return;

    const published = surveys.filter(s => s.status === 'published');
    let analysisText = 'Analiza los siguientes resultados de mis encuestas:\n\n';

    published.forEach(survey => {
      const surveyResponses = (responses || []).filter(r => r.surveyId === survey.id);
      analysisText += `**Encuesta: ${survey.title}**\n`;
      analysisText += `Respuestas totales: ${surveyResponses.length}\n\n`;

      survey.questions.forEach((q, qi) => {
        analysisText += `P${qi + 1}: ${q.text}\n`;
        const answers = surveyResponses.map(r => r.answers[q.id]).filter(Boolean);

        if (q.type === 'text') {
          analysisText += `Respuestas: ${answers.map(a => `"${a}"`).join(', ')}\n`;
        } else if (q.type === 'radio' || q.type === 'yesno') {
          const counts = {};
          answers.forEach(a => { counts[a] = (counts[a] || 0) + 1; });
          Object.entries(counts).forEach(([opt, count]) => {
            analysisText += `  ${opt}: ${count} (${((count / answers.length) * 100).toFixed(0)}%)\n`;
          });
        } else if (q.type === 'scale') {
          const avg = answers.length > 0 ? (answers.reduce((s, v) => s + v, 0) / answers.length).toFixed(1) : 0;
          analysisText += `  Promedio: ${avg}/5\n`;
        } else if (q.type === 'checkbox') {
          const counts = {};
          answers.forEach(arr => {
            if (Array.isArray(arr)) arr.forEach(a => { counts[a] = (counts[a] || 0) + 1; });
          });
          Object.entries(counts).forEach(([opt, count]) => {
            analysisText += `  ${opt}: ${count}\n`;
          });
        }
        analysisText += '\n';
      });
    });

    analysisText += '\nDame un análisis detallado con: 1) Resumen general, 2) Tendencias clave, 3) Puntos de mejora, 4) Recomendaciones concretas.';
    setInput(analysisText);
  };

  const useTemplate = (template) => {
    setInput(template.prompt);
    setShowTemplates(false);
  };

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMsg = { role: 'user', content: input.trim() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const config = getProviderConfig();
      const surveyContext = buildSurveyContext();
      const systemPrompt = `Eres un asistente experto en encuestas, análisis de datos e investigación. Responde siempre en español. Sé conciso pero útil. Usa markdown para formatear tus respuestas cuando sea apropiado (negritas, listas, etc).${surveyContext}`;

      if (provider === 'openai' || provider === 'custom') {
        const apiMessages = [
          { role: 'system', content: systemPrompt },
          ...newMessages.slice(-20).map(m => ({ role: m.role, content: m.content })),
        ];

        const res = await fetch(config.endpoint || 'https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
          body: JSON.stringify({ model: config.model || 'gpt-3.5-turbo', messages: apiMessages, max_tokens: 2048 }),
        });
        const data = await res.json();
        if (data.error) throw new Error(data.error.message);
        setMessages([...newMessages, { role: 'assistant', content: data.choices?.[0]?.message?.content || 'Sin respuesta' }]);

      } else if (provider === 'google') {
        const res = await fetch(`${config.endpoint}?key=${apiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contents: [{ parts: [{ text: systemPrompt + '\n\nUsuario: ' + input.trim() }] }] }),
        });
        const data = await res.json();
        if (data.error) throw new Error(data.error.message);
        setMessages([...newMessages, { role: 'assistant', content: data.candidates?.[0]?.content?.parts?.[0]?.text || 'Sin respuesta' }]);

      } else if (provider === 'anthropic') {
        const res = await fetch(config.endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-api-key': apiKey,
            'anthropic-version': '2023-06-01',
            'anthropic-dangerous-direct-browser-access': 'true',
          },
          body: JSON.stringify({
            model: config.model,
            max_tokens: 2048,
            system: systemPrompt,
            messages: [{ role: 'user', content: input.trim() }],
          }),
        });
        const data = await res.json();
        if (data.error) throw new Error(data.error.message);
        setMessages([...newMessages, { role: 'assistant', content: data.content?.[0]?.text || 'Sin respuesta' }]);
      }
    } catch (err) {
      setMessages([...newMessages, { role: 'assistant', content: `Error: ${err.message}\n\nVerifica tu API Key y que el proveedor esté configurado correctamente.` }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const hasPublishedSurveys = surveys?.some(s => s.status === 'published');
  const hasResponses = responses?.length > 0;

  // ===== UNLOCK SCREEN =====
  if (!unlocked) {
    return (
      <div className="ai-page page-content">
        <div className="survey-header">
          <h1>Asistente IA</h1>
          <p>Conecta tu propia API y desbloquea funciones de inteligencia artificial</p>
        </div>

        <div className="glass-card ai-unlock-card">
          <div className="ai-unlock-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--nebula-purple-light)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2a4 4 0 0 1 4 4v2H8V6a4 4 0 0 1 4-4z"/><rect x="3" y="8" width="18" height="14" rx="3"/><circle cx="12" cy="16" r="2"/>
            </svg>
          </div>
          <h2>Desbloquear IA</h2>
          <p>Conecta tu propia API Key para usar el asistente. Compatible con varios proveedores.</p>

          <div className="ai-provider-select">
            <label>Proveedor de IA</label>
            <select value={provider} onChange={(e) => setProvider(e.target.value)}>
              {AI_PROVIDERS.map((p) => (
                <option key={p.value} value={p.value}>{p.label}</option>
              ))}
            </select>
          </div>

          {provider === 'custom' && (
            <>
              <div className="form-group" style={{ marginBottom: '1rem', textAlign: 'left' }}>
                <label style={{ fontSize: '0.85rem', color: 'var(--star-dim)', marginBottom: '0.4rem', display: 'block', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>
                  URL del Endpoint
                </label>
                <input type="text" placeholder="https://api.ejemplo.com/v1/chat/completions" value={customEndpoint} onChange={(e) => setCustomEndpoint(e.target.value)} />
              </div>
              <div className="form-group" style={{ marginBottom: '1rem', textAlign: 'left' }}>
                <label style={{ fontSize: '0.85rem', color: 'var(--star-dim)', marginBottom: '0.4rem', display: 'block', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>
                  Modelo
                </label>
                <input type="text" placeholder="gpt-3.5-turbo" value={customModel} onChange={(e) => setCustomModel(e.target.value)} />
              </div>
            </>
          )}

          <div className="api-input-group">
            <input
              type="password"
              placeholder="Pega tu API Key aquí..."
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleUnlock()}
            />
            <button className="btn btn-primary" onClick={handleUnlock}>Activar</button>
          </div>

          <p style={{ fontSize: '0.78rem', color: 'var(--star-dim)', marginTop: '0.8rem', lineHeight: 1.5 }}>
            Tu API Key se guarda solo en tu navegador. Nunca pasa por nuestros servidores.
          </p>
        </div>

        <div className="features-grid" style={{ marginTop: '2rem', maxWidth: '1100px', margin: '2rem auto' }}>
          {[
            { title: 'Chat Inteligente', desc: 'Conversaciones con IA para generar ideas, analizar datos y resolver dudas.', icon: (
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--nebula-purple-light)" strokeWidth="1.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            )},
            { title: 'Tu API, Tu Control', desc: 'Usa tu propia clave. Tú decides el proveedor, modelo y costos.', icon: (
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--stellar-cyan)" strokeWidth="1.5"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            )},
            { title: 'Multi-Proveedor', desc: 'OpenAI, Google Gemini, Anthropic Claude o cualquier API compatible.', icon: (
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--nebula-pink-light)" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
            )},
          ].map((f, i) => (
            <div className="glass-card feature-card" key={i}>
              <div className="feature-icon-wrapper">{f.icon}</div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ===== CHAT INTERFACE =====
  return (
    <div className="ai-page page-content">
      <div className="glass-card ai-chat-container">
        {/* Header */}
        <div className="ai-chat-header">
          <h3>
            <span className="status-dot" />
            {AI_PROVIDERS.find((p) => p.value === provider)?.label || 'Personalizado'}
          </h3>
          <div style={{ display: 'flex', gap: '0.4rem' }}>
            <button className="btn btn-sm btn-secondary" onClick={clearChat} title="Limpiar chat">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
            </button>
            <button className="btn btn-sm btn-danger" onClick={handleDisconnect}>
              Desconectar
            </button>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="ai-quick-actions">
          {hasPublishedSurveys && hasResponses && (
            <button className="ai-action-chip" onClick={analyzeWithAI}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
              Analizar mis encuestas
            </button>
          )}
          <button
            className={`ai-action-chip ${showTemplates ? 'active' : ''}`}
            onClick={() => setShowTemplates(!showTemplates)}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M9 12h6"/><path d="M12 9v6"/></svg>
            Plantillas
          </button>
        </div>

        {/* Templates Panel */}
        {showTemplates && (
          <div className="ai-templates-panel">
            {PROMPT_TEMPLATES.map((t, i) => (
              <button className="ai-template-btn" key={i} onClick={() => useTemplate(t)}>
                <span className="ai-template-icon">{t.icon}</span>
                <span>{t.label}</span>
              </button>
            ))}
          </div>
        )}

        {/* Messages */}
        <div className="ai-messages">
          {messages.map((msg, i) => (
            <div key={i} className={`ai-message ${msg.role}`}>
              {msg.role === 'assistant' ? (
                <div className="ai-message-content" dangerouslySetInnerHTML={{ __html: renderMarkdown(msg.content) }} />
              ) : (
                <div className="ai-message-content">{msg.content}</div>
              )}
              <button
                className="ai-copy-btn"
                onClick={() => copyMessage(msg.content, i)}
                title="Copiar"
              >
                {copiedIndex === i ? '✓' : (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                )}
              </button>
            </div>
          ))}
          {loading && (
            <div className="ai-message assistant">
              <div className="ai-typing">
                <span /><span /><span />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="ai-input-bar">
          <input
            type="text"
            placeholder="Escribe tu mensaje..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={loading}
          />
          <button className="btn btn-primary btn-sm" onClick={sendMessage} disabled={loading || !input.trim()}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          </button>
        </div>
      </div>
    </div>
  );
}
