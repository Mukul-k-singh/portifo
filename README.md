# 🚀 Premium Developer Portfolio

A production-ready, visually stunning, and fully responsive developer portfolio built with React 19, Tailwind CSS v4, Framer Motion, and modern web technologies.

Inspired by the design quality of **Linear**, **Vercel**, **Stripe**, and **Apple**.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-Latest-646CFF?logo=vite)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-Latest-0055FF?logo=framer)

---

## ✨ Features

- **12 Animated Sections** — Hero, About, Skills, Projects, Experience, Certifications, Services, Testimonials, Blog, Contact
- **Glassmorphism Design** — Beautiful frosted glass cards with gradient accents
- **Smooth Animations** — Scroll reveal, stagger, typing, floating elements via Framer Motion
- **Interactive UI** — Project modals, skill category tabs, testimonial carousel
- **Responsive Design** — Mobile-first, works on all screen sizes
- **Contact Form** — Validated form with EmailJS integration
- **SEO Optimized** — React Helmet, semantic HTML, Open Graph tags
- **Dark Theme** — Premium dark color scheme with purple/blue/cyan gradients

---

## 🛠 Tech Stack

| Technology        | Purpose                |
| ----------------- | ---------------------- |
| React 19          | UI Framework           |
| Vite              | Build Tool             |
| Tailwind CSS v4   | Styling                |
| Framer Motion     | Animations             |
| React Router      | Routing                |
| Redux Toolkit     | State Management       |
| React Icons       | Icon Library           |
| EmailJS           | Contact Form           |
| React Helmet      | SEO                    |
| Axios             | HTTP Client            |

---

## 📁 Project Structure

```
src/
├── animations/         # Framer Motion variants
├── assets/             # Images, resume, media
├── components/
│   ├── common/         # Button, GlassCard, SectionHeader, etc.
│   ├── layout/         # Navbar, Footer
│   └── sections/       # Hero, About, Skills, Projects, etc.
├── constants/          # Centralized data (data.js)
├── context/            # React contexts
├── hooks/              # Custom hooks
├── layouts/            # Page layouts
├── pages/              # Route pages
├── redux/              # Redux store & slices
├── services/           # EmailJS service
├── styles/             # Global CSS
└── utils/              # Helper functions
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 20+ installed
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd portfolio

# Install dependencies
npm install

# Create environment file
cp .env.example .env
# Edit .env with your EmailJS credentials

# Start development server
npm run dev
```

The app will be running at `http://localhost:5173`.

### Build for Production

```bash
npm run build
```

The build output will be in the `dist/` directory.

---

## ⚙️ Configuration

### Personalizing Content

All portfolio data is centralized in **`src/constants/data.js`**. Edit this file to customize:

- Personal information (name, bio, social links)
- Skills and proficiency levels
- Projects
- Work experience
- Certifications
- Services offered
- Testimonials
- Blog posts

### EmailJS Setup

1. Create a free account at [EmailJS](https://www.emailjs.com/)
2. Create an email service and template
3. Add your credentials to `.env`:

```
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

---

## 🌐 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm run build
# Upload the dist/ folder to Netlify
```

### GitHub Pages

```bash
npm run build
# Deploy the dist/ folder to gh-pages branch
```

---

## 📝 Customization Guide

| What to Change         | File                        |
| ---------------------- | --------------------------- |
| Personal info          | `src/constants/data.js`     |
| Colors & theme         | `src/styles/index.css`      |
| Animations             | `src/animations/variants.js`|
| Section layout         | `src/components/sections/`  |
| Navigation links       | `src/constants/data.js`     |
| SEO meta tags          | `src/pages/Home.jsx`        |

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ by Mukul Kumar Singh
