# Juan Manuel Semper — Portfolio

Portfolio personal de **Juan Manuel Semper**, desarrollador de software y estudiante avanzado de Ingeniería en Sistemas de Información (UTN FRLP).

**Sitio:** https://juanmasemper-github-io-lac.vercel.app/

![Vista previa del portfolio](site-react/public/images/og-image.jpg)

## Características

- **Escena 3D/4D propia:** un teseracto (hipercubo 4D) que rota en los planos XW, YW y ZW, se proyecta a 3D y luego a 2D, y reacciona al scroll y al puntero. Se dibuja en Canvas, sin librerías externas, junto a un campo de partículas en profundidad.
- Tarjetas con inclinación 3D, órbita de tecnologías alrededor de la foto y secciones que entran en perspectiva.
- Versión en español e inglés, tema claro y oscuro.
- Proyectos filtrables por categoría, con un detalle accesible (se cierra con Escape y mantiene el foco).
- Formulario de contacto con Formspree y protección antispam.
- Respeta la preferencia de movimiento reducido del sistema.

## Stack

React 18 · Vite · CSS · Canvas 2D · Vercel

## Ejecutar localmente

```bash
cd site-react
npm install
npm run dev
```

Build de producción: `npm run build` (genera `site-react/dist/`). Vercel compila con la configuración de `vercel.json`.

## Estructura

- `site-react/src/components/`: secciones del sitio (Hero, Stats, About, Skills, Experience, Projects, Contact) y la escena `Hyperspace.jsx`.
- `site-react/src/i18n.js`: textos en español e inglés.
- `site-react/src/styles.css`: estilos y temas.
- `site-react/public/`: CV en PDF e imágenes (WebP).

La versión anterior del sitio, en HTML y CSS sin framework, quedó guardada en la rama `legacy-sitio-viejo`.
