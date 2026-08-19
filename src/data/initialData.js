/* ======================================================
   📦 INMUNOGUMMIS — SEED & DEFAULT DATA
   ====================================================== */

export const INITIAL_PRODUCT_CONTENT = {
  heroBadge: 'Crea y Emprende 2026',
  heroTitle: 'INMUNOGUMMIS',
  heroSubtitle: 'Gomitas que nacen de nuestra idea y mejoran con la tuya.',
  heroDesc: 'Un emprendimiento escolar desarrollado por el equipo TON — Águila de los Andes de la IES San Román / José Ignacio Miranda (Juliaca). Creamos bienestar natural a través de gomitas nutritivas formuladas con insumos tradicionales andinos.',
  productName: 'INMUNOGUMMIS — Frasco Familiar',
  presentation: 'Frasco de 60 gomitas',
  productDesc: 'Nuestras gomitas combinan ingredientes naturales seleccionados para brindarte energía, frescura y vitalidad en un formato práctico, delicioso y fácil de consumir.',
  valuePropTitle: '¿Por qué elegir INMUNOGUMMIS?',
  valuePropSubtitle: 'Innovación escolar basada en la nutrición natural y la participación de la comunidad',
  heroImage: '', // Will fallback to asset if empty
  productImage: '',
};

export const INITIAL_INGREDIENTS = [
  {
    id: 'ing-1',
    name: 'Vitamina C',
    emoji: '🍊',
    desc: 'Nutriente esencial que aporta frescura cítrica y vitalidad diaria.',
    role: 'Aporte vitamínico y antioxidante',
    visible: true,
    order: 1,
  },
  {
    id: 'ing-2',
    name: 'Miel Pura de Abeja',
    emoji: '🍯',
    desc: 'Endulzante natural que suaviza la textura de la gomita y aporta energía rápida y saludable.',
    role: 'Base natural y textura suave',
    visible: true,
    order: 2,
  },
  {
    id: 'ing-3',
    name: 'Propóleo',
    emoji: '🐝',
    desc: 'Insumo natural apícola tradicionalmente apreciado por sus propiedades reconfortantes.',
    role: 'Protección y bienestar tradicional',
    visible: true,
    order: 3,
  },
  {
    id: 'ing-4',
    name: 'Jengibre',
    emoji: '🫚',
    desc: 'Raíz aromática que aporta una agradable calidez y una nota especiada equilibrada.',
    role: 'Sabor característico y sensación térmica',
    visible: true,
    order: 4,
  },
  {
    id: 'ing-5',
    name: 'Limón',
    emoji: '🍋',
    desc: 'Cítrico que realza el balance entre dulce y ácido, proporcionando una sensación refrescante.',
    role: 'Equilibrio de acidez y frescura',
    visible: true,
    order: 5,
  },
  {
    id: 'ing-6',
    name: 'Eucalipto',
    emoji: '🌿',
    desc: 'Aroma fresco y balsámico característico de los valles andinos.',
    role: 'Toque aromático reconfortante',
    visible: true,
    order: 6,
  },
];

export const INITIAL_EVOLUTION_STAGES = [
  {
    id: 'evo-1',
    title: 'Idea Inicial & Diagnóstico',
    date: 'Marzo 2026',
    desc: 'Identificamos que muchas personas buscan formas prácticas y agradables de consumir insumos naturales como miel y cítricos para el frío de Juliaca.',
    status: 'completed',
  },
  {
    id: 'evo-2',
    title: 'Primer Prototipo Artesanal',
    date: 'Abril 2026',
    desc: 'Elaboramos las primeras gomitas de prueba regulando la consistencia de la gelatina y la dosificación de miel pura.',
    status: 'completed',
  },
  {
    id: 'evo-3',
    title: 'Pruebas Sensoriales & Receta',
    date: 'Mayo 2026',
    desc: 'Ajustamos los extractos de jengibre y eucalipto para lograr un equilibrio suave que encante a grandes y chicos.',
    status: 'completed',
  },
  {
    id: 'evo-4',
    title: 'Encuestas Comunitarias',
    date: 'Junio 2026',
    desc: 'Lanzamos encuestas en el colegio y la comunidad para conocer las preferencias de sabor, empaque y precio.',
    status: 'completed',
  },
  {
    id: 'evo-5',
    title: 'Mejoras y Sabor Fresa',
    date: 'Julio 2026',
    desc: 'Gracias a una propuesta votada en INMUNOGUMMIS OPEN, incorporamos con éxito el extracto de fresa natural.',
    status: 'completed',
  },
  {
    id: 'evo-6',
    title: 'Producto Actual: Frasco de 60 Gomitas',
    date: 'Agosto 2026',
    desc: 'Presentación final lista para el concurso escolar Crea y Emprende 2026, con sellado hermético y etiquetado informativo.',
    status: 'current',
  },
];

export const INITIAL_LAB_EXPERIMENTS = [
  {
    id: 'lab-1',
    title: 'Gomitas con Pectina Vegetal',
    badge: 'En Pruebas',
    desc: 'Investigación para crear una alternativa 100% vegana sustituyendo la grenetina por pectina de manzana.',
  },
  {
    id: 'lab-2',
    title: 'Sellado al Vacío y Humedad',
    badge: 'Completado',
    desc: 'Comprobación de conservación de la textura y frescura durante 90 días en el clima seco de Juliaca.',
  },
  {
    id: 'lab-3',
    title: 'Presentación Sachet Bolsillo',
    badge: 'Próximo Experimento',
    desc: 'Diseño de un empaque biodegradable pequeño de 10 gomitas para llevar a la escuela o trabajo.',
  },
];

export const INITIAL_TEAM = [
  {
    id: 'team-1',
    name: 'Mamani Caira Juber Aldair',
    role: 'Líder de Proyecto & Producción',
    desc: 'Coordinación general, estandarización de la receta y control de calidad.',
    visible: true,
  },
  {
    id: 'team-2',
    name: 'Huanca Huarsaya Fernando Duberly',
    role: 'Innovación & Gestión Financiera',
    desc: 'Administración de costos, presupuestos y coordinación de propuestas abiertas.',
    visible: true,
  },
  {
    id: 'team-3',
    name: 'Quispe Condori Cristian Ronald',
    role: 'Marketing, Diseño & Comunidad',
    desc: 'Diseño de marca, difusión comunitaria y moderación de opiniones.',
    visible: true,
  },
  {
    id: 'team-4',
    name: 'Quispe Quispe Juan Miguel',
    role: 'Logística & Suministros',
    desc: 'Selección de insumos naturales locales y proveedores de miel y cítricos.',
    visible: true,
  },
  {
    id: 'team-5',
    name: 'Dayron Rodrigo Ramos Ramos',
    role: 'Investigación & Laboratorio',
    desc: 'Pruebas de textura, formulación de sabores y registro de experimentos.',
    visible: true,
  },
];

export const INITIAL_GALLERY = [
  {
    id: 'gal-1',
    title: 'Frasco oficial INMUNOGUMMIS',
    category: 'Producto',
    desc: 'Presentación con 60 gomitas nutritivas selladas.',
    public: true,
  },
  {
    id: 'gal-2',
    title: 'Selección de Miel Andina',
    category: 'Ingredientes',
    desc: 'Insumos 100% naturales para la formulación.',
    public: true,
  },
  {
    id: 'gal-3',
    title: 'Pruebas de moldeado en Laboratorio',
    category: 'Laboratorio',
    desc: 'Elaboración artesanal controlada en el taller escolar.',
    public: true,
  },
  {
    id: 'gal-4',
    title: 'Equipo TON — Águila de los Andes',
    category: 'Equipo',
    desc: 'Estudiantes de la IES San Román trabajando en el proyecto.',
    public: true,
  },
];

export const INITIAL_PROPOSALS = [
  {
    id: 'prop-1',
    title: 'Incorporar sabor a Fresa Natural',
    description: 'Proponemos añadir extracto de fresa natural para que las gomitas tengan un sabor más afrutado y dulce, especialmente atractivo para los más pequeños.',
    category: 'Sabores',
    author: 'Huanca Huarsaya Fernando Duberly',
    date: '2026-07-15T10:30:00.000Z',
    votes: 42,
    votedUsers: [],
    status: 'IMPLEMENTADA',
  },
  {
    id: 'prop-2',
    title: 'Frascos de vidrio con descuento por retorno ecológico',
    description: 'Para cuidar el medio ambiente de Juliaca, propongo que podamos devolver los frascos limpios y recibir un descuento en la siguiente compra.',
    category: 'Presentación',
    author: 'Mamani Caira Juber Aldair',
    date: '2026-08-01T14:15:00.000Z',
    votes: 28,
    votedUsers: [],
    status: 'EVALUACION',
  },
  {
    id: 'prop-3',
    title: 'Incrementar la infusión de propóleo para el invierno',
    description: 'En los meses de más frío en la región Puno, sería excelente tener una edición con mayor presencia de propóleo y miel.',
    category: 'Ingredientes',
    author: 'Quispe Condori Cristian Ronald',
    date: '2026-08-05T09:40:00.000Z',
    votes: 19,
    votedUsers: [],
    status: 'DISCUSION',
  },
  {
    id: 'prop-4',
    title: 'Presentación individual en bolsita sachet de 10 gomitas',
    description: 'Tener una bolsita pequeña para llevar a la escuela o de paseo sin necesidad de cargar el frasco completo de 60 unidades.',
    category: 'Presentación',
    author: 'Quispe Quispe Juan Miguel',
    date: '2026-08-10T16:20:00.000Z',
    votes: 15,
    votedUsers: [],
    status: 'NUEVA',
  },
];

export const INITIAL_FORUM_COMMENTS = [
  {
    id: 'com-1',
    targetId: 'prop-1',
    author: 'Félix Vilca Choque (Docente Asesor)',
    content: 'Excelente propuesta. La fresa aporta vitamina C natural y su dulzor complementa perfectamente el toque suave del limón.',
    date: '2026-07-16T11:00:00.000Z',
  },
  {
    id: 'com-2',
    targetId: 'prop-2',
    author: 'Dayron Rodrigo Ramos Ramos',
    content: 'Muy buena iniciativa ecológica. Evaluaremos la viabilidad del frasco de vidrio vs empaques biodegradables.',
    date: '2026-08-02T16:00:00.000Z',
  },
  {
    id: 'com-3',
    targetId: 'Ingredientes',
    author: 'Comunidad Escolar San Román',
    content: 'Nos encanta que usen miel de abeja natural en lugar de azúcar refinada industrial. Se nota la diferencia en el sabor.',
    date: '2026-08-06T18:30:00.000Z',
  },
];

export const INITIAL_SURVEYS = [
  {
    id: 'surv-inmuno-1',
    title: 'Encuesta: Preferencias y Próxima Versión de INMUNOGUMMIS',
    description: 'Ayúdanos a elegir los nuevos sabores e innovaciones para la siguiente etapa de nuestro emprendimiento escolar.',
    status: 'published',
    createdAt: '2026-08-01T08:00:00.000Z',
    questions: [
      {
        id: 'q1',
        type: 'radio',
        text: '¿Qué sabor te gustaría probar en una futura edición de INMUNOGUMMIS?',
        required: true,
        options: ['🍓 Fresa Silvestre', '🍍 Piña y Naranja', '🫐 Arándano Andino', '🍏 Manzana y Miel'],
      },
      {
        id: 'q2',
        type: 'scale',
        text: '¿Cómo calificarías la practicidad del frasco de 60 gomitas? (1: Poco práctico - 5: Muy práctico)',
        required: true,
        options: [],
      },
      {
        id: 'q3',
        type: 'checkbox',
        text: '¿Qué características valoras más en este producto?',
        required: false,
        options: ['Ingredientes 100% naturales', 'Sin azúcares artificiales', 'Formato masticable agradable', 'Precio accesible escolar', 'Apoyo al emprendimiento local'],
      },
      {
        id: 'q4',
        type: 'yesno',
        text: '¿Recomendarías INMUNOGUMMIS a tus compañeros o familia?',
        required: true,
        options: [],
      },
      {
        id: 'q5',
        type: 'text',
        text: '¿Qué otra sugerencia o idea tienes para el equipo de TON — Águila de los Andes?',
        required: false,
        options: [],
      },
    ],
  },
];

export const INITIAL_SURVEY_RESPONSES = [
  {
    surveyId: 'surv-inmuno-1',
    answers: {
      q1: '🍓 Fresa Silvestre',
      q2: 5,
      q3: ['Ingredientes 100% naturales', 'Formato masticable agradable'],
      q4: 'Sí',
      q5: '¡Gran trabajo chicos! Muy ricas gomitas.',
    },
    submittedAt: '2026-08-05T12:00:00.000Z',
  },
  {
    surveyId: 'surv-inmuno-1',
    answers: {
      q1: '🫐 Arándano Andino',
      q2: 5,
      q3: ['Ingredientes 100% naturales', 'Apoyo al emprendimiento local'],
      q4: 'Sí',
      q5: 'El eucalipto le da una sensación muy refrescante.',
    },
    submittedAt: '2026-08-08T15:30:00.000Z',
  },
];

// Default SHA-256 hash for "inmunogummis2026"
// Echo -n "inmunogummis2026" | sha256sum
export const DEFAULT_ADMIN_HASH = '461bbdfa11eecf847ffceea65d064cfb63f23ee65a6c3dd7a3915bc32b13c7d6';
