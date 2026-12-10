# 🚀 Rishi Preetham — Personal Developer Portfolio

> Premium, futuristic personal developer portfolio built for **Rishi Preetham**, Computer Science and Engineering student specializing in **Artificial Intelligence and Machine Learning** at **REVA University**.

Designed with a Midnight Luxury aesthetic featuring deep midnight navy backgrounds (`#0B1020`), muted lavender and soft blue accents (`#A78BFA` & `#7DD3FC`), interactive 3D centerpiece with Three.js / React Three Fiber, fluid Framer Motion animations, and a tailored asymmetric project showcase.

---

## 🌟 Key Highlights

- **Aesthetic Direction**: Midnight Luxury visual identity with glassmorphism, soft ambient gradient lighting, grain textures, and editorial typography (`Space Grotesk` + `Inter` + `JetBrains Mono`).
- **Interactive 3D Universe**: Persistent full-viewport WebGL space powered by Three.js & React Three Fiber featuring scroll-choreographed camera flight across 6 spatial landmarks, drag-to-spin Quantum Core, interactive 3D Free-Roam Explorer mode, and 3D perspective tilt cards (`Card3D` + `TechGlobe3D`).
- **Smooth Animations**: Motion-designed entrances, active scroll navigation indicator, particle celebrations, and customizable desktop cursor tracker.
- **Accurate Branding & Academic Integrity**: Purely verified factual records with zero fabricated stats, degrees, or CGPAs.
  - **B.Tech**: Artificial Intelligence and Machine Learning at **REVA University** (Currently Pursuing).
  - **Diploma**: Computer Science and Engineering at **Nitte Meenakshi Institute of Technology** (Completed).
- **Featured Projects**:
  1. **Donation Management System**: Live on Vercel (`https://donation-management-system-sandy.vercel.app/`), built with React, Vite, and Supabase.
  2. **VoxRead**: Intelligent Assistive Reading & Auditory Study Companion, live on Vercel (`https://vox-read-five.vercel.app`), built with React, Vite, Web Speech API, Piper WASM, PDF.js, and Chrome AI.
  3. **SkillSwap**: Peer-to-peer knowledge exchange platform concept created with Google Antigravity.
  4. **IPL Ticket Booking System**: Stadium ticketing application concept with Node.js and Supabase integration.
- **Interactive Modals & Contact**:
  - Interactive **Resume Modal** with clean CV formatting and print/PDF download.
  - Contact Form with live validation, realistic submission state, and mail client fallback.

---

## 🛠️ Tech Stack

| Category | Technologies |
| :--- | :--- |
| **Frontend Framework** | React 18, Vite |
| **Styling & Design System** | Tailwind CSS, PostCSS, Custom Modern Glassmorphism |
| **3D & Creative Coding** | Three.js, React Three Fiber, React Three Drei |
| **Motion & Interactions** | Framer Motion, Canvas Confetti |
| **Icons** | Lucide React, Custom Tech SVGs |
| **Backend Integration** | Supabase ready |
| **Deployment** | Vercel, GitHub Pages |

---

## 📂 Project Architecture

```
rishi-portfolio/
├── public/
│   ├── images/                 # Profile photography assets
│   └── favicon.svg             # Custom branded RP SVG monogram favicon
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Floating glassmorphism navbar with scroll progress & 3D trigger
│   │   ├── Hero.jsx            # Cinematic hero with interactive 3D core stage and CTA triggers
│   │   ├── WorldCanvas3D.jsx   # Full-viewport scroll-choreographed 3D WebGL space + Explore mode
│   │   ├── Card3D.jsx          # Interactive 3D perspective tilt & specular glare card wrapper
│   │   ├── TechGlobe3D.jsx     # Interactive draggable 3D spherical skill cloud
│   │   ├── About.jsx           # Editorial bio, profile portrait, & technical pillars
│   │   ├── Skills.jsx          # Categorized tech stack with branded SVGs & hover glows
│   │   ├── Projects.jsx        # Asymmetric project showcase with alternating layout
│   │   ├── ProjectMockup.jsx   # Custom interactive UI mockups for each project
│   │   ├── Education.jsx       # Vertical timeline (B.Tech REVA & Diploma NMIT)
│   │   ├── Journey.jsx         # 7-milestone progression from Diploma to AI & Hackathons
│   │   ├── Contact.jsx         # Validated contact form, direct email copy, & social handles
│   │   ├── Footer.jsx          # RP monogram, quick links, and legal copyright
│   │   ├── CustomCursor.jsx    # Fluid desktop cursor tracker (disabled on touch devices)
│   │   └── ResumeModal.jsx     # Printable CV preview & PDF trigger
│   ├── data/
│   │   └── portfolioData.js    # Single source of truth for personal data & projects
│   ├── App.jsx                 # Root layout with preloader
│   ├── index.css               # Design tokens, custom scrollbars, and noise overlay
│   └── main.jsx                # React DOM entry point
├── index.html                  # SEO metadata, Open Graph tags & Google Fonts
├── tailwind.config.js          # Electric violet / cyan theme configurations
├── vite.config.js              # Vite build setup with code-splitting
├── vercel.json                 # Vercel deployment configuration
└── package.json
```

---

## 🚀 Getting Started

### 1. Prerequisites
Ensure you have **Node.js (v18+)** and **npm** installed on your machine.

### 2. Installation
```bash
# Clone the repository
git clone https://github.com/Rishi07-R/rishi-portfolio.git

# Navigate into the project directory
cd rishi-portfolio

# Install dependencies
npm install
```

### 3. Run Locally (Development)
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:3000`.

### 4. Build for Production
```bash
npm run build
```
Optimized static production files will be output to the `dist/` directory.

---

## ✏️ Customizing Placeholders

The project is structured with a single configuration file at `src/data/portfolioData.js`:

1. **Email Address**: Update `email` with your actual address in `src/data/portfolioData.js`.
2. **LinkedIn URL**: Update `linkedin` with your official profile link.
3. **GitHub Repositories**: Update `githubUrl` under each project in `projectsData`.
4. **Profile Photo**: Replace `/images/rishi-profile.png` in `public/images/` or update `profileImage` in `src/data/portfolioData.js`.

---

## 🌐 Deploying to Vercel

1. Push this repository to your GitHub account:
   ```bash
   git init
   git add .
   git commit -m "feat: complete futuristic developer portfolio for Rishi Preetham"
   git branch -M main
   git remote add origin https://github.com/Rishi07-R/rishi-portfolio.git
   git push -u origin main
   ```
2. Log into [Vercel](https://vercel.com) and click **"Add New Project"**.
3. Import your GitHub repository.
4. Framework preset will automatically detect **Vite**.
5. Click **"Deploy"** — your portfolio is live worldwide!

---

## 📄 License

Created for **Rishi Preetham**. Open-source under the MIT License.
