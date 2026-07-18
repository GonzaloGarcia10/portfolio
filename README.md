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
