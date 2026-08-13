# Krishna Gupta — Portfolio

A premium, dark-themed portfolio website for a hardware engineer specializing in RTL design, embedded systems, FPGA development, and RISC-V processor architecture.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Fonts:** Inter + JetBrains Mono

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm 9+ installed

### Installation

```bash
# Clone the repository
git clone https://github.com/krishnag-12/portfolio.git
cd portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project on [vercel.com](https://vercel.com)
3. Deploy — zero configuration needed

### Environment Variables (Optional)

Create a `.env.local` file for optional GitHub API integration:

```env
GITHUB_TOKEN=your_personal_access_token
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout, fonts, metadata, JSON-LD
│   ├── page.tsx                # Main landing page (all sections)
│   ├── globals.css             # Design tokens, animations, utilities
│   ├── not-found.tsx           # Custom 404 page
│   └── projects/[slug]/       # Project detail pages
├── components/
│   ├── layout/                 # Navbar, Footer, Command Palette
│   ├── sections/               # Hero, About, Projects, etc.
│   ├── graphics/               # PCB background, Waveform, Signal
│   └── shared/                 # Reusable: SectionHeader, ScrollReveal
├── hooks/                      # useScrollSpy, useReducedMotion
└── lib/
    ├── constants.ts            # All data: projects, skills, timeline
    └── utils.ts                # cn(), copyToClipboard, formatDate
```

## Features

- Animated PCB trace background with flowing signal pulses
- Scroll-spy navigation with auto-hide/show
- Command palette (Ctrl/Cmd+K) for keyboard-first navigation
- Filterable project gallery with category tabs
- Individual project deep-dive pages
- Animated skill progress bars
- Interactive timeline
- Copy-to-clipboard email
- Engineering-themed 404 page
- Responsive design (320px to 4K)
- Accessibility: reduced motion, ARIA labels, keyboard nav
- SEO: Open Graph, Twitter Cards, JSON-LD, sitemap

## License

MIT

## Author

**Krishna Gupta**
Hardware Engineer · RTL Designer · Embedded Systems

- GitHub: [@krishnag-12](https://github.com/krishnag-12)
- LinkedIn: [krishnagupta125](https://www.linkedin.com/in/krishnagupta125/)
- Email: gkrishna7976@gmail.com
