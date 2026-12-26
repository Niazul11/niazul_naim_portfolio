# Md. Niazul Islam Naim — Portfolio

[![Live Portfolio](https://img.shields.io/badge/Live_Portfolio-Visit_Site-008B8B?style=for-the-badge&logo=vercel&logoColor=white)](https://niazulnaimportfolio.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-Niazul11-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Niazul11)
[![CI](https://img.shields.io/github/actions/workflow/status/Niazul11/niazul_naim_portfolio/ci.yml?branch=main&style=for-the-badge&label=CI)](https://github.com/Niazul11/niazul_naim_portfolio/actions/workflows/ci.yml)
[![React](https://img.shields.io/badge/React-19-149eca?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-646cff?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)

**[Live Portfolio](https://niazulnaimportfolio.vercel.app/)** · [Highlights](#highlights) · [Featured Work](#featured-work) · [Technology Stack](#technology-stack) · [Local Development](#local-development)

A responsive, accessible portfolio for **Md. Niazul Islam Naim**, a Computer Science and Engineering graduate of Daffodil International University who builds web applications and works on machine learning research.

The portfolio presents selected engineering projects, research work, education, certifications, technical skills, and professional contact information in a polished single-page experience with dedicated routes.

## Highlights

- Responsive portfolio sections for About, Journey, Work, Credentials, and Contact
- English and Bengali localization
- Light, dark, and system theme modes
- Standard and large text sizes
- Standard and high-contrast accessibility modes
- Reduced-motion support
- Keyboard-accessible command palette (`Ctrl/Cmd + K`)
- Project filtering and detailed project dialogs
- Embedded CV preview and download
- Reading progress and back-to-top controls
- Browser-history-aware client-side navigation
- SEO metadata, Open Graph tags, and structured Person data

## Featured Work

| Project | Category | Technology |
|---|---|---|
| [ThreadFlow](https://threadflow-five.vercel.app) | Garment order, production and shipment tracking | React, TypeScript, Node.js, Express, PostgreSQL, JWT |
| [TechPulse](https://techpulse-sooty.vercel.app) | Electronics shop with cart, wishlist and checkout | React, TypeScript, Node.js, Express, PostgreSQL, JWT |
| [Early Dengue Detection](https://dengue-ml-website.vercel.app) | Machine learning research with an open dataset | Python, scikit-learn, pandas, JavaScript |
| [File System Simulator](https://niazul11.github.io/file-system-simulator/) | Unix-style file system with crash recovery | TypeScript, React |
| [Drop-Tower Telemetry Lab](https://drop-tower-telemetry-lab.vercel.app) | 3D physics simulation | React, TypeScript, Three.js |

## Technology Stack

This site itself is built with the libraries below.

### Application

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- Motion
- Lucide React

### Skills shown on the site

- **Languages:** JavaScript, TypeScript, Python, SQL, C++
- **Front end:** React, HTML, CSS, Tailwind CSS
- **Back end and database:** Node.js, Express.js, REST APIs, JWT, PostgreSQL, MySQL
- **Machine learning:** scikit-learn, pandas, NumPy
- **Tools:** Git, GitHub, Vercel

## Project Structure

```text
src/
├── App.tsx                  # Application shell and route composition
├── main.tsx                 # React entry point
├── index.css                # Global styles and design tokens
├── components/              # Portfolio sections, dialogs, and UI components
├── data/
│   ├── localization.ts      # English and Bengali content
│   └── portfolioData.ts     # Projects, skills, education, and profile data
├── hooks/                   # Reveal, theme, navigation, and interaction hooks
└── utils/                   # Routing, filtering, motion, theme, and UI helpers
public/
├── assets/
│   ├── certificates/        # Credential documents and images
│   ├── docs/                # Downloadable CV
│   └── projects/            # Project preview artwork
├── robots.txt
└── sitemap.xml
report/
├── StudentID_Portfolio.pdf
├── StudentID_Portfolio_Report.md
└── screenshots/
```

## Routes

| Route | View |
|---|---|
| `/` | Portfolio overview |
| `/journey` | Experience and education journey |
| `/work` | Selected projects and project archive |
| `/credentials` | Technical skills, education, and certifications |
| `/contact` | Contact and professional profiles |

Aliases such as `/about`, `/projects`, `/skills`, and `/experience` are normalized to the corresponding portfolio routes.

## Local Development

### Prerequisites

- Node.js
- npm

### Installation

```bash
git clone https://github.com/Niazul11/niazul_naim_portfolio.git
cd niazul_naim_portfolio
npm install
```

### Start the development server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`.

### Available scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server on port 3000 |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build on port 3000 |
| `npm run lint` | Run the TypeScript type check |
| `npm run start` | Start Vite preview on port 3000 |
| `npm run clean` | Remove the generated `dist/` directory |

## Production Build

```bash
npm run lint
npm run build
npm run preview
```

Deploy the generated `dist/` directory to a static-hosting service such as Vercel, Netlify, or GitHub Pages. Configure the host to rewrite unknown paths to `index.html` so direct visits to `/work`, `/journey`, `/credentials`, and `/contact` work correctly.

## Content Management

Update portfolio content in:

- `src/data/portfolioData.ts` — profile information, projects, journey, education, certifications, and skills
- `src/data/localization.ts` — English and Bengali interface content
- `public/assets/` — CV, certificates, portrait, and project preview assets
- `index.html` — SEO metadata and structured data

## Accessibility

The interface includes semantic sections, keyboard navigation, focus management, visible command and dialog controls, system-aware themes, configurable contrast and text scale, and reduced-motion handling.

## Contact

- **Email:** [niajulnaim@gmail.com](mailto:niajulnaim@gmail.com)
- **LinkedIn:** [linkedin.com/in/niazulnaim](https://www.linkedin.com/in/niazulnaim)
- **GitHub:** [github.com/Niazul11](https://github.com/Niazul11)
- **Location:** Dhaka, Bangladesh

## License

Portfolio source and content are owned by Md. Niazul Islam Naim. All rights reserved unless a separate license is explicitly added.