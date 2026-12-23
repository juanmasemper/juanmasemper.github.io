import React, { createContext, useContext } from 'react'

export const translations = {
  es: {
    meta: { title: 'Juan Manuel Semper | Desarrollador de Software', description: 'Portfolio de Juan Manuel Semper: estudiante avanzado de Ingeniería en Sistemas, desarrollo de software con Python y Django, análisis funcional, automatización, datos e IA.' },
    nav: { home: 'Inicio', about: 'Perfil', skills: 'Stack', experience: 'Experiencia', projects: 'Proyectos', contact: 'Contacto' },
    hero: {
      role: 'Desarrollador full stack en La Plata',
      summary: 'Hago sistemas de gestión, paneles de datos y automatizaciones con Python, Django y React.',
      projects: 'Ver proyectos',
      cv: 'Descargar CV',
      meta: 'Disponible full time: presencial, híbrido o remoto.'
    },
    stats: [
      { value: 15, suffix: '+', label: 'apps Django en un sistema modular' },
      { value: 40, suffix: '+', label: 'endpoints REST desarrollados' },
      { value: 500, suffix: '+', label: 'inscripciones en la plataforma CNEISI' },
      { value: 7, suffix: '', label: 'proyectos web desarrollados' }
    ],
    about: {
      title: 'Perfil profesional',
      text: 'Estudiante avanzado de Ingeniería en Sistemas de Información (UTN FRLP, 95% aprobado) con experiencia en desarrollo de software end-to-end, APIs REST, análisis funcional, automatización y datos. Aplico herramientas de IA al desarrollo, aprendizaje y resolución de problemas. Perfil proactivo y analítico, orientado a transformar necesidades del negocio en soluciones tecnológicas.',
      text2: 'Trabajo de punta a punta: relevamiento con usuarios, análisis de procesos, diseño e implementación de funcionalidades, pruebas y despliegue, con conocimientos académicos de IA generativa y ciencia de datos. Me caracterizan el aprendizaje rápido, la iniciativa y la orientación a resolver necesidades concretas del negocio.',
      data: 'Datos de contacto',
      location: 'Ubicación',
      locationValue: 'La Plata, Buenos Aires, Argentina',
      phone: 'Teléfono',
      email: 'Email',
      availability: 'Disponibilidad',
      availabilityValue: 'Full time · presencial / híbrida / remota',
      languages: 'Idiomas',
      languagesValue: 'Español nativo · Inglés intermedio'
    },
    skills: { title: 'Conocimientos técnicos', soft: 'Competencias', functional: 'Análisis funcional y metodologías' },
    techGroups: {
      Languages: 'Lenguajes',
      Backend: 'Backend',
      Frontend: 'Frontend',
      Data: 'Datos',
      AI: 'IA y automatización',
      DevOps: 'Cloud y DevOps'
    },
    functionalList: ['Relevamiento de requerimientos', 'Procesos de negocio', 'Reglas de negocio', 'Documentación funcional', 'Modelado de datos', 'Validación con usuarios', 'Scrum', 'Kanban'],
    softList: ['Pensamiento analítico', 'Resolución de problemas', 'Comunicación con usuarios', 'Comunicación con perfiles técnicos y no técnicos', 'Trabajo en equipo', 'Proactividad', 'Autonomía', 'Criterio de producto', 'Aprendizaje autónomo'],
    experience: {
      title: 'Experiencia y formación',
      work: 'Experiencia profesional',
      education: 'Formación académica',
      diplomas: 'Diplomas',
      workItems: [
        {
          title: 'Desarrollador de Software (Pasantía)',
          where: 'Instituto de Previsión Social (IPS), Provincia de Buenos Aires',
          when: 'Oct 2025 – Jun 2026',
          bullets: [
            'Desarrollo full stack en sistema modular Django (15+ aplicaciones, 40+ endpoints REST): relevamiento de requerimientos, implementación, pruebas con pytest y puesta en producción.',
            'Automatización de conciliaciones, cálculos, notificaciones y reportes con Celery; funcionalidades en tiempo real con WebSockets.',
            'Gestión de datos críticos, reglas de negocio y trazabilidad; PostgreSQL, Docker y Git.',
            'Comunicación con áreas usuarias para comprender circuitos operativos, definir requerimientos y traducirlos en soluciones técnicas.'
          ]
        }
      ],
      educationItems: [
        { title: 'Bachiller en Cs. Sociales', where: 'Colegio del Centenario', when: '2013 – 2018', icon: 'school' },
        { title: 'Ingeniería en Sistemas de Información', where: 'UTN FRLP', when: '95% aprobado · Abril 2019 – 2027 (estimado)', desc: 'Programación, estructuras de datos, bases de datos, análisis y diseño de sistemas, arquitectura de software y ciencia de datos.', icon: 'university' },
        { title: 'Desarrollo Frontend', where: 'CoderHouse', when: 'Agosto – Diciembre 2025', desc: 'HTML, CSS, JavaScript, React, diseño responsive, consumo de APIs y publicación de sitios.', icon: 'coderhouse' }
      ]
    },
    projects: { title: 'Proyectos destacados', rest: 'Más trabajos', compare: { text: 'El congreso nacional de estudiantes de sistemas gestionaba sus inscripciones en planillas. En equipo hicimos la plataforma, que recibió más de 500.', alt: 'Página de inicio de la plataforma de inscripciones CNEISI', label: 'Compará el antes y el después', before: 'Planilla de ejemplo', after: 'Plataforma real', columns: ['Nombre', 'Regional', 'Pago', 'Estado', 'Nota'], sample: 'Ejemplo', yes: 'Sí' }, intro: 'Más proyectos y demos en mi GitHub:', all: 'Todos', categories: { fullstack: 'Full stack', frontend: 'Frontend', data: 'Datos' }, filterLabel: 'Filtrar proyectos por tecnología', open: 'Ver caso de estudio' },
    projectPage: { back: 'Volver a proyectos', live: 'Ver sitio en vivo', code: 'Ver código', screenshot: 'Captura', overview: 'Resumen', overviewTitle: 'De qué se trata', features: 'Funcionalidades', featuresTitle: 'Qué hace', stack: 'Stack', stackTitle: 'Tecnologías', prev: 'Anterior', next: 'Siguiente', more: 'Más proyectos', notFound: 'No encontré ese proyecto' },
    footer: { tagline: 'Software a medida · Automatización · Datos e IA' },
    contact: {
      title: 'Contacto',
      intro: 'Disponibilidad full time · presencial / híbrida / remota',
      networks: 'Redes',
      whatsappMessage: '¡Hola Juan Manuel! Vi tu portfolio y me gustaría hablar con vos sobre una consulta o un proyecto a medida.',
      whatsapp: 'WhatsApp',
      copy: 'Copiar',
      copied: 'Copiado',
      copyFailed: 'No se pudo copiar',
      send: 'Enviar mensaje',
      sending: 'Enviando...',
      success: 'Mensaje enviado',
      error: 'No se pudo enviar. Probá más tarde o escribime por email.',
      optional: '(opcional)',
      blank: 'Completá este campo',
      badEmail: 'Escribí un email completo, por ejemplo nombre@correo.com',
      placeholders: { name: 'Tu nombre', phone: 'Teléfono', email: 'Tu email', subject: 'Asunto', message: 'Mensaje' }
    },
    theme: { change: 'Cambiar tema' },
    language: { change: 'Cambiar idioma' },
    menu: { open: 'Abrir menú' }
  },
  en: {
    meta: { title: 'Juan Manuel Semper | Software Developer', description: 'Portfolio of Juan Manuel Semper: advanced Systems Engineering student, software development with Python and Django, functional analysis, automation, data and AI.' },
    nav: { home: 'Home', about: 'Profile', skills: 'Stack', experience: 'Experience', projects: 'Projects', contact: 'Contact' },
    hero: {
      role: 'Full stack developer in La Plata, Argentina',
      summary: 'I build management systems, data dashboards and automations with Python, Django and React.',
      projects: 'View projects',
      cv: 'Download CV',
      meta: 'Available full time: on-site, hybrid or remote.'
    },
    stats: [
      { value: 15, suffix: '+', label: 'Django apps in a modular system' },
      { value: 40, suffix: '+', label: 'REST endpoints built' },
      { value: 500, suffix: '+', label: 'registrations on the CNEISI platform' },
      { value: 7, suffix: '', label: 'web projects built' }
    ],
    about: {
      title: 'Professional profile',
      text: 'Advanced Information Systems Engineering student (UTN FRLP, 95% completed) with experience in end-to-end software development, REST APIs, functional analysis, automation and data. I apply AI tools to development, learning and problem solving. Proactive and analytical profile, focused on turning business needs into technology solutions.',
      text2: 'I work end to end: gathering requirements with users, process analysis, designing and implementing features, testing and deployment, with academic knowledge of generative AI and data science. Defined by fast learning, initiative and a focus on solving concrete business needs.',
      data: 'Contact details',
      location: 'Location',
      locationValue: 'La Plata, Buenos Aires, Argentina',
      phone: 'Phone',
      email: 'Email',
      availability: 'Availability',
      availabilityValue: 'Full time · on-site / hybrid / remote',
      languages: 'Languages',
      languagesValue: 'Spanish (native) · English (intermediate)'
    },
    skills: { title: 'Technical skills', soft: 'Core competencies', functional: 'Functional analysis & methodologies' },
    techGroups: {
      Languages: 'Languages',
      Backend: 'Backend',
      Frontend: 'Frontend',
      Data: 'Data',
      AI: 'AI & automation',
      DevOps: 'Cloud & DevOps'
    },
    functionalList: ['Requirements gathering', 'Business processes', 'Business rules', 'Functional documentation', 'Data modeling', 'User validation', 'Scrum', 'Kanban'],
    softList: ['Analytical thinking', 'Problem solving', 'Communication with users', 'Communication with technical and non-technical profiles', 'Teamwork', 'Proactivity', 'Autonomy', 'Product judgment', 'Self-directed learning'],
    experience: {
      title: 'Experience & education',
      work: 'Professional experience',
      education: 'Education',
      diplomas: 'Certificates',
      workItems: [
        {
          title: 'Software Developer (Internship)',
          where: 'Instituto de Previsión Social (IPS), Province of Buenos Aires',
          when: 'Oct 2025 – Jun 2026',
          bullets: [
            'Full stack development on a modular Django system (15+ applications, 40+ REST endpoints): requirements gathering, implementation, testing with pytest and production release.',
            'Automation of reconciliations, calculations, notifications and reports with Celery; real-time features with WebSockets.',
            'Management of critical data, business rules and traceability; PostgreSQL, Docker and Git.',
            'Worked with user areas to understand operational flows, define requirements and turn them into technical solutions.'
          ]
        }
      ],
      educationItems: [
        { title: 'Social Sciences High School Diploma', where: 'Colegio del Centenario', when: '2013 – 2018', icon: 'school' },
        { title: 'Information Systems Engineering', where: 'UTN FRLP', when: '95% completed · April 2019 – 2027 (expected)', desc: 'Programming, data structures, databases, systems analysis and design, software architecture and data science.', icon: 'university' },
        { title: 'Frontend Development', where: 'CoderHouse', when: 'August – December 2025', desc: 'HTML, CSS, JavaScript, React, responsive design, API consumption and site deployment.', icon: 'coderhouse' }
      ]
    },
    projects: { title: 'Featured projects', rest: 'More work', compare: { text: 'The national congress of systems engineering students ran its registrations on spreadsheets. As a team we built the platform, which handled more than 500.', alt: 'Home page of the CNEISI registration platform', label: 'Compare before and after', before: 'Sample spreadsheet', after: 'Real platform', columns: ['Name', 'Campus', 'Paid', 'Status', 'Note'], sample: 'Sample', yes: 'Yes' }, intro: 'More projects and demos on my GitHub:', all: 'All', categories: { fullstack: 'Full stack', frontend: 'Frontend', data: 'Data' }, filterLabel: 'Filter projects by technology', open: 'View case study' },
    projectPage: { back: 'Back to projects', live: 'View live site', code: 'View code', screenshot: 'Screenshot', overview: 'Overview', overviewTitle: 'What it is', features: 'Features', featuresTitle: 'What it does', stack: 'Stack', stackTitle: 'Technologies', prev: 'Previous', next: 'Next', more: 'More projects', notFound: 'Project not found' },
    footer: { tagline: 'Custom software · Automation · Data & AI' },
    contact: {
      title: 'Contact',
      intro: 'Available full time · on-site / hybrid / remote',
      networks: 'Social',
      whatsappMessage: 'Hi Juan Manuel! I saw your portfolio and would like to discuss an inquiry or a custom project with you.',
      whatsapp: 'WhatsApp',
      copy: 'Copy',
      copied: 'Copied',
      copyFailed: 'Could not copy',
      send: 'Send message',
      sending: 'Sending...',
      success: 'Message sent',
      error: 'Could not send. Try again later or email me.',
      optional: '(optional)',
      blank: 'Please fill in this field',
      badEmail: 'Enter a full email, for example name@mail.com',
      placeholders: { name: 'Your name', phone: 'Phone', email: 'Email', subject: 'Subject', message: 'Message' }
    },
    theme: { change: 'Change theme' },
    language: { change: 'Change language' },
    menu: { open: 'Open menu' }
  }
}

// Un texto puede ser igual en los dos idiomas (string) o tener una versión para cada uno ({ es, en }).
export const localize = (text, lang) => typeof text === 'string' ? text : text[lang]

export const LanguageContext = createContext({ lang: 'es', t: translations.es })
export function useLanguage(){ return useContext(LanguageContext) }
