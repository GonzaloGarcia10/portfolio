# Portfolio - Gonzalo García Vega

Portfolio profesional construido con React + Vite.

## Estructura

```
├── index.html                 # Punto de entrada mínimo de Vite
├── src/
│   ├── main.jsx               # Montaje de React en #root
│   ├── App.jsx                # Componente raíz con todos los sections
│   ├── App.css                # Estilos del portfolio
│   ├── index.css              # Reset base
│   ├── translations.js        # Traducciones ES/EN
│   ├── context/
│   │   └── LanguageContext.jsx # Context para i18n
│   └── components/
│       ├── Header.jsx         # Navbar + lang toggle + menú mobile
│       ├── Hero.jsx           # Sección principal
│       ├── About.jsx          # Sobre mí + highlights
│       ├── Skills.jsx         # Habilidades (frontend/backend/devops)
│       ├── Projects.jsx       # Proyectos con links a GitHub
│       ├── Experience.jsx     # Timeline + formación académica
│       ├── Contact.jsx        # Métodos de contacto + CV download
│       ├── Footer.jsx         # Footer
│       └── NoiseOverlay.jsx   # Efecto visual
├── assets/
│   ├── img/
│   │   ├── foto.png           # Foto de perfil
│   │   └── Gonzalo-Garcia-CV.pdf
│   └── ...
├── vite.config.js
└── package.json
```

## Tecnologías

- React 19
- Vite
- CSS vanilla (sin frameworks)

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Despliegue (GitHub Pages)

El sitio se publica en <https://gonzalgarci10.github.io/portfolio/> desde la rama `gh-pages`.

```bash
npm run deploy
```

Esto construye el sitio (Vite usa `base: '/portfolio/'` en `vite.config.js`) y hace push de `dist/` a la rama `gh-pages`. GitHub Pages lo publica automáticamente unos minutos después de cada push.

## Despliegue (Netlify)

El sitio también se publica en <https://gonzalo-portfolio.netlify.app>.

```bash
npm run deploy:netlify
```

Esto construye una variante del sitio en `dist-netlify/` (con `base: '/'`, porque en Netlify el sitio vive en la raíz) y la publica en producción con la CLI de Netlify (requiere `npx netlify login` una vez).
