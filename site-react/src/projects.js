// Proyectos destacados. Cada uno tiene su página en /proyectos/<slug>.
// Los textos van en español (es) e inglés (en), salvo nombres que no se traducen (ver localize en i18n.js); category usa las claves de t.projects.categories.
export const projects = [
  {
    slug: 'epsi-gestion',
    title: { es: 'EPSI · Sistema de gestión', en: 'EPSI · Management system' },
    // Identidad tomada de epsi-gestion.vercel.app (modo oscuro).
    theme: {
      vars: { '--bg': '#15110e', '--page-bg': 'radial-gradient(ellipse at 50% 0, rgba(132,80,18,.35), transparent 60%), #15110e', '--surface': '#241c15', '--surface-2': '#2e241b', '--card': '#241c15', '--chip-bg': '#2e241b', '--border': 'rgba(255,195,109,.16)', '--text': '#f9f0e3', '--heading': '#f9f0e3', '--muted': '#c6b49c', '--accent': '#ffb54e', '--accent2': '#ffc779', '--on-accent': '#2d1b0b', '--glow': 'rgba(255,181,78,.25)', '--shadow': '0 20px 50px rgba(0,0,0,.45)', '--font-display': 'Georgia, serif', '--font-body': 'system-ui, -apple-system, "Segoe UI", sans-serif' },
      scheme: 'dark'
    },
    category: 'fullstack',
    tags: ['Next.js', 'libSQL', 'WhatsApp'],
    stack: ['Next.js', 'libSQL', 'WhatsApp', 'Vercel'],
    img: '/images/epsi-gestion-preview.webp',
    previewFit: 'contain',
    previewBackground: '#15110e',
    link: 'https://epsi-gestion.vercel.app/',
    context: { es: 'Cliente · Espacio Psi Interdisciplinario', en: 'Client · Espacio Psi Interdisciplinario' },
    desc: {
      es: 'Gestión de pacientes, sesiones y pagos para Espacio Psi Interdisciplinario',
      en: 'Patient, session and payment management for Espacio Psi Interdisciplinario'
    },
    // Presentación en la portada, donde va como proyecto principal.
    feature: {
      es: 'Un sistema a medida para que los profesionales de Espacio Psi Interdisciplinario lleven pacientes, sesiones y pagos en un solo lugar. Cada uno entra con su cuenta, y se integra con WhatsApp para la atención y los comprobantes.',
      en: 'A custom system that lets the professionals at Espacio Psi Interdisciplinario manage patients, sessions and payments in one place. Each one signs in with their own account, and it integrates with WhatsApp for inquiries and receipts.'
    },
    detail: {
      es: 'Aplicación web a medida que centraliza pacientes, sesiones, vencimientos y estados de pago. Incluye acceso privado por profesional, historial de actividad e integración con WhatsApp para la atención y la gestión de comprobantes. Desarrollada con Next.js y una base de datos libSQL, con despliegue en Vercel.',
      en: 'Custom web application that brings together patients, sessions, due dates and payment statuses. Includes private access for each professional, an activity history and WhatsApp integration for inquiries and payment receipt management. Built with Next.js and a libSQL database, deployed on Vercel.'
    },
    features: {
      es: ['Pacientes y sesiones centralizados en un solo lugar', 'Control de vencimientos y estados de pago', 'Acceso privado para cada profesional', 'Historial de actividad', 'Integración con WhatsApp para la atención y los comprobantes'],
      en: ['Patients and sessions in one place', 'Due dates and payment status tracking', 'Private access for each professional', 'Activity history', 'WhatsApp integration for inquiries and receipts']
    }
  },
  {
    slug: 'simofleet',
    title: { es: 'SIMOFLEET · Monitoreo de flotas', en: 'SIMOFLEET · Fleet monitoring' },
    // Identidad tomada del modo oscuro del sistema (app/globals.css del repo frontend).
    theme: {
      vars: { '--bg': '#0b1020', '--page-bg': '#0b1020', '--surface': '#151d32', '--surface-2': '#202a46', '--card': '#151d32', '--chip-bg': '#202a46', '--border': '#2d3856', '--text': '#f8fafc', '--heading': '#f8fafc', '--muted': '#b8c2d6', '--accent': '#9298ff', '--accent2': '#a5aaff', '--on-accent': '#0b1020', '--glow': 'rgba(124,131,255,.25)', '--shadow': '0 20px 50px rgba(0,0,0,.45)', '--font-display': '"DM Sans", Arial, sans-serif', '--font-body': '"DM Sans", Arial, sans-serif' },
      fonts: 'family=DM+Sans:wght@400;500;600;700',
      scheme: 'dark'
    },
    category: 'fullstack',
    tags: ['Next.js', 'Node.js', 'PostgreSQL', 'Go'],
    stack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'RabbitMQ', 'Socket.IO', 'Go'],
    img: '/images/simofleet-preview.webp',
    context: { es: 'Proyecto Final de Ingeniería en Sistemas, UTN La Plata · 2026', en: 'Systems Engineering final project, UTN La Plata · 2026' },
    desc: {
      es: 'Seguimiento de vehículos por GPS, con mapa, alertas e historial de recorridos · Tesis en equipo de cinco',
      en: 'GPS vehicle tracking with a map, alerts and route history · Thesis by a team of five'
    },
    detail: {
      es: 'Plataforma web para monitorear una flota de vehículos. Un servicio en Go recibe los datos de los GPS y los envía por RabbitMQ a una API en Node.js, que los guarda en PostgreSQL y actualiza el mapa en tiempo real. La hicimos entre cinco. Participé en los requerimientos, el diseño UX/UI, el modelo de alertas, las vistas por rol, el panel principal y la gestión de usuarios, clientes y vehículos. También trabajé en la validación de los datos de GPS en la API y en el servicio de Go, las pruebas y la documentación final.',
      en: 'Web platform for monitoring a vehicle fleet. A Go service receives data from the GPS devices and sends it through RabbitMQ to a Node.js API, which stores it in PostgreSQL and updates the map in real time. Five of us built it. I took part in the requirements, UX/UI design, alert model, role-based views, main dashboard and the management of users, clients and vehicles. I also worked on GPS data validation in the API and the Go service, testing and the final documentation.'
    },
    features: {
      es: ['Mapa con la posición de cada vehículo', 'Alertas que el operador se asigna y resuelve, con registro de quién y cuándo', 'Historial de recorridos con distancia, duración y velocidad', 'Permisos por rol: cada cliente ve solo su propia flota', 'Gestión de clientes, usuarios, vehículos y dispositivos GPS'],
      en: ['Map with the position of each vehicle', 'Alerts that operators take on and resolve, with a record of who and when', 'Route history with distance, duration and speed', 'Role-based permissions: each client sees only their own fleet', 'Management of clients, users, vehicles and GPS devices']
    }
  },
  {
    slug: 'finance-flow',
    title: 'Finance Flow',
    // Identidad tomada de argentina-financeflow.vercel.app.
    theme: {
      vars: { '--bg': '#f4f3fb', '--page-bg': '#f4f3fb', '--surface': '#ffffff', '--surface-2': '#f7f5fd', '--card': '#ffffff', '--chip-bg': '#ffffff', '--border': '#e7e1f3', '--text': '#1b1733', '--heading': '#20163c', '--muted': '#6b6488', '--accent': '#6240ce', '--accent2': '#7c4ddb', '--on-accent': '#ffffff', '--glow': 'rgba(98,64,206,.2)', '--shadow': '0 3px 0 #ede8f6, 0 12px 28px #2f19540c', '--font-display': 'Geist, Arial, sans-serif', '--font-body': 'Geist, Arial, sans-serif' },
      fonts: 'family=Geist:wght@400;500;600;700',
      scheme: 'light'
    },
    category: 'fullstack',
    tags: ['Next.js', 'PostgreSQL', 'Prisma'],
    stack: ['Next.js', 'Better Auth', 'Prisma', 'PostgreSQL'],
    img: '/images/financeflow-preview.webp',
    previewFit: 'contain',
    previewBackground: '#f8f5fc',
    link: 'https://argentina-financeflow.vercel.app/',
    desc: {
      es: 'Finanzas personales con registro de movimientos, filtros y gráficos',
      en: 'Personal finance app with transaction tracking, filters and charts'
    },
    detail: {
      es: 'Aplicación de finanzas personales para registrar movimientos, analizar gastos y organizar las finanzas del mes. Incluye registro e inicio de sesión, edición y eliminación de movimientos, filtros y gráficos. Desarrollada con Next.js, Better Auth, Prisma y PostgreSQL, con datos separados por cuenta.',
      en: 'Personal finance application for tracking transactions, analyzing spending and organizing monthly finances. Includes sign-up and sign-in, transaction editing and deletion, filters and charts. Built with Next.js, Better Auth, Prisma and PostgreSQL, with separate data for each account.'
    },
    features: {
      es: ['Registro e inicio de sesión', 'Alta, edición y eliminación de movimientos', 'Filtros y gráficos para analizar gastos', 'Datos separados por cuenta'],
      en: ['Sign-up and sign-in', 'Create, edit and delete transactions', 'Filters and charts to analyze spending', 'Separate data for each account']
    }
  },
  {
    slug: 'phi-monitor',
    title: 'Phi Asset Management · Monitor',
    // Identidad tomada de phi-monitor-acceso.vercel.app (modo oscuro).
    theme: {
      vars: { '--bg': '#101a2b', '--page-bg': '#101a2b', '--surface': '#18283f', '--surface-2': '#223855', '--card': '#18283f', '--chip-bg': '#223855', '--border': '#2a3d5c', '--text': '#f0f3fa', '--heading': '#fff1ce', '--muted': '#a9b6ca', '--accent': '#fff1ce', '--accent2': '#fff1ce', '--on-accent': '#172842', '--glow': 'rgba(255,241,206,.15)', '--shadow': '0 16px 40px rgba(0,0,0,.35)', '--font-display': 'Georgia, "Times New Roman", serif', '--font-body': '"Segoe UI", system-ui, sans-serif' },
      scheme: 'dark'
    },
    category: 'data',
    tags: ['Python', 'Excel', 'Alpaca API'],
    stack: ['Python', 'Excel', 'Alpaca API', 'JavaScript'],
    img: '/images/phi-monitor-preview.webp',
    previewFit: 'contain',
    previewBackground: '#0e1828',
    link: 'https://phi-monitor-acceso.vercel.app/',
    desc: {
      es: 'Monitor de acciones, CEDEARs y ETF con búsqueda y filtros por sector',
      en: 'Stock, CEDEAR and ETF monitor with search and sector filters'
    },
    detail: {
      es: 'Monitor financiero que transforma datos de una planilla Excel en una interfaz web para consultar acciones, CEDEARs y ETF. Incluye búsqueda por compañía o ticker, filtros por sector, ordenamiento, fichas de activos y vista compacta para celulares. Ofrece acceso con cuenta, interfaz en español e inglés e integración con Alpaca para consultar cotizaciones de los símbolos cubiertos.',
      en: 'Financial monitor that turns Excel spreadsheet data into a web interface for browsing stocks, CEDEARs and ETFs. Includes company or ticker search, sector filters, sorting, asset details and a compact mobile view. Offers account-based access, Spanish and English interfaces and Alpaca integration for quotes on supported symbols.'
    },
    features: {
      es: ['Datos de una planilla Excel convertidos en interfaz web', 'Búsqueda por compañía o ticker', 'Filtros por sector y ordenamiento', 'Fichas de activos y vista compacta para celulares', 'Acceso con cuenta, en español e inglés', 'Cotizaciones de los símbolos cubiertos vía Alpaca'],
      en: ['Excel spreadsheet data turned into a web interface', 'Company or ticker search', 'Sector filters and sorting', 'Asset details and a compact mobile view', 'Account-based access, in Spanish and English', 'Quotes for supported symbols via Alpaca']
    }
  },
  {
    slug: 'epsi-links',
    title: { es: 'EPSI · Linktree personalizado', en: 'EPSI · Custom Linktree' },
    // Identidad tomada de epsi-citybell-laplata.vercel.app.
    theme: {
      vars: { '--bg': '#15110e', '--page-bg': 'radial-gradient(ellipse at 50% 0, rgba(82,50,28,.55), transparent 62%), #15110e', '--surface': 'rgba(255,255,255,.04)', '--surface-2': 'rgba(255,255,255,.07)', '--card': '#1d1713', '--chip-bg': '#1d1713', '--border': 'rgba(255,255,255,.075)', '--text': '#f9f0e3', '--heading': '#f9f0e3', '--muted': '#c6b49c', '--accent': '#ffb54e', '--accent2': '#ffb54e', '--on-accent': '#2d1b0b', '--glow': 'rgba(255,181,78,.25)', '--shadow': '0 20px 50px rgba(0,0,0,.4)', '--font-display': 'Georgia, serif', '--font-body': 'Arial, Helvetica, sans-serif' },
      scheme: 'dark'
    },
    category: 'frontend',
    tags: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
    stack: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
    img: '/images/epsi-preview.webp',
    previewFit: 'contain',
    link: 'https://epsi-citybell-laplata.vercel.app/',
    context: { es: 'Cliente · Espacio Psi Interdisciplinario', en: 'Client · Espacio Psi Interdisciplinario' },
    desc: {
      es: 'Página de enlaces y contacto a medida para Espacio Psi Interdisciplinario · City Bell y La Plata',
      en: 'Custom link and contact page for Espacio Psi Interdisciplinario · City Bell and La Plata'
    },
    detail: {
      es: 'Página responsive tipo Linktree, diseñada a medida para EPSI. Reúne sus redes sociales y permite elegir una especialidad para contactar a cada profesional por WhatsApp o correo. Identidad visual propia, animaciones y despliegue en Vercel.',
      en: 'Responsive Linktree-style page built for EPSI. Brings together its social profiles and lets visitors choose a specialty to contact each professional via WhatsApp or email. Custom visual identity, animations and Vercel deployment.'
    },
    features: {
      es: ['Diseño responsive con identidad visual propia', 'Redes sociales reunidas en un solo lugar', 'Selección de especialidad para llegar a cada profesional', 'Contacto directo por WhatsApp o correo', 'Animaciones y despliegue en Vercel'],
      en: ['Responsive design with its own visual identity', 'Social profiles in one place', 'Pick a specialty to reach each professional', 'Direct contact via WhatsApp or email', 'Animations and Vercel deployment']
    }
  },
  {
    slug: 'portfolio',
    title: { es: 'Portfolio web personal', en: 'Personal web portfolio' },
    category: 'frontend',
    tags: ['React', 'JavaScript', 'Canvas 4D'],
    stack: ['React', 'Vite', 'Canvas 2D', 'CSS', 'Vercel'],
    img: '/images/portfolio-preview.webp',
    previewFit: 'contain',
    previewBackground: '#15191b',
    link: 'https://juanmasemper-github-io-lac.vercel.app',
    code: 'https://github.com/juanmasemper/juanmasemper.github.io',
    context: { es: 'Proyecto personal · 2026', en: 'Personal project · 2026' },
    desc: {
      es: 'React, Canvas y Vercel · escena 3D/4D interactiva · 2026',
      en: 'React, Canvas and Vercel · interactive 3D/4D scene · 2026'
    },
    detail: {
      es: 'Sitio responsive en React con versión en español e inglés, tema claro/oscuro y una escena interactiva propia: un teseracto (hipercubo 4D) que rota en cuatro dimensiones y reacciona al scroll y al puntero, dibujado en Canvas sin librerías externas. Despliegue en Vercel.',
      en: 'Responsive React site with Spanish and English versions, light/dark theme and a custom interactive scene: a tesseract (4D hypercube) rotating in four dimensions that reacts to scroll and pointer, drawn on Canvas without external libraries. Deployed on Vercel.'
    },
    features: {
      es: ['Teseracto 4D en Canvas que reacciona al scroll y al puntero', 'La captura de cada proyecto se transforma en su página al abrirlo', 'Página de caso de estudio para cada proyecto', 'Versión en español e inglés, tema claro y oscuro', 'Identidad visual propia'],
      en: ['4D tesseract on Canvas that reacts to scroll and pointer', 'Each project screenshot morphs into its own page when opened', 'Case study page for each project', 'Spanish and English versions, light and dark theme', 'Custom visual identity']
    }
  },
  {
    slug: 'cneisi',
    title: { es: 'Plataforma de inscripciones CNEISI', en: 'CNEISI registration platform' },
    // Sin sitio publicado: colores tomados de la captura de la plataforma.
    theme: {
      vars: { '--bg': '#ffffff', '--page-bg': '#ffffff', '--surface': '#f4fbfb', '--surface-2': '#ecfbff', '--card': '#ffffff', '--chip-bg': '#ecfbff', '--border': '#cdeef1', '--text': '#181818', '--heading': '#181818', '--muted': '#4f5a66', '--accent': '#1a6be0', '--accent2': '#2f66b5', '--on-accent': '#ffffff', '--glow': 'rgba(26,107,224,.2)', '--shadow': '0 10px 30px rgba(24,24,24,.08)', '--font-display': 'Montserrat, Arial, sans-serif', '--font-body': 'Montserrat, Arial, sans-serif' },
      fonts: 'family=Montserrat:wght@400;500;600;800',
      scheme: 'light'
    },
    category: 'frontend',
    tags: ['HTML', 'CSS', 'JavaScript', 'Django'],
    stack: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Django'],
    img: '/images/cneisi-preview.webp',
    code: 'https://github.com/juanmasemper/cneisi',
    context: { es: 'Proyecto en equipo · 2024', en: 'Team project · 2024' },
    desc: {
      es: 'Inscripciones al Congreso Nacional de Estudiantes de Ingeniería en Sistemas · Proyecto en equipo, participé en el frontend',
      en: 'Registration for the National Congress of Systems Engineering Students · Team project, I worked on the frontend'
    },
    detail: {
      es: 'Plataforma web hecha en equipo para gestionar las inscripciones al congreso, que antes se llevaban en planillas. Recibió más de 500 inscripciones. Mi participación fue en el frontend.',
      en: 'Web platform built by a team to manage registrations for the congress, previously handled in spreadsheets. It received more than 500 registrations. My contribution was on the frontend.'
    },
    features: {
      es: ['Página pública del congreso', 'Inscripción de asistentes', 'Panel de gestión', 'Seguimiento del estado de cada inscripción'],
      en: ['Public page for the congress', 'Attendee registration', 'Management panel', 'Status tracking for each registration']
    }
  },
  {
    slug: 'jotastore',
    title: 'JotaStore',
    // Identidad tomada de ojotastore.vercel.app.
    theme: {
      vars: { '--bg': '#000000', '--page-bg': 'radial-gradient(circle at 50% 0%, #111111, #000000)', '--surface': 'rgba(255,255,255,.06)', '--surface-2': 'rgba(255,255,255,.1)', '--card': '#151515', '--chip-bg': '#151515', '--border': 'rgba(255,255,255,.1)', '--text': '#f5f5f5', '--heading': '#cba6f7', '--muted': '#b5b5b5', '--accent': '#cba6f7', '--accent2': '#cba6f7', '--on-accent': '#111111', '--glow': 'rgba(203,166,247,.25)', '--shadow': '0 20px 50px rgba(0,0,0,.5)', '--font-display': 'Poppins, sans-serif', '--font-body': 'Poppins, sans-serif' },
      fonts: 'family=Poppins:wght@400;600;700',
      scheme: 'dark'
    },
    category: 'frontend',
    tags: ['React', 'Vite', 'E-commerce'],
    stack: ['React', 'Vite'],
    img: '/images/jotastore-image.webp',
    link: 'https://ojotastore.vercel.app/',
    context: { es: 'Curso Desarrollador Front-end · CoderHouse', en: 'Front-end Developer course · CoderHouse' },
    desc: {
      es: 'E-commerce de indumentaria urbana · Proyecto realizado para el curso de Desarrollador Front-end de CoderHouse',
      en: 'Urban fashion e-commerce · Project developed for the CoderHouse Front-end Developer course'
    },
    detail: {
      es: 'Tienda online con catálogo de productos, filtros, detalle de artículos y carrito de compras, realizada para el curso de Desarrollador Front-end de CoderHouse.',
      en: 'Online store with a product catalog, filters, item details, and shopping cart, developed for the CoderHouse Front-end Developer course.'
    },
    features: {
      es: ['Catálogo de productos', 'Filtros', 'Detalle de cada artículo', 'Carrito de compras'],
      en: ['Product catalog', 'Filters', 'Item details', 'Shopping cart']
    }
  }
]

export const projectPath = slug => `/proyectos/${slug}`
