# Dr. Joshi's Holistic Clinic — Website

## Stack
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React

## Setup

```bash
npm install
npm run dev
```

Dev server runs on `http://localhost:3000`

## Key Routes
| Route | Description |
|-------|-------------|
| `/` | Home page |
| `/landing` | New Oralic-inspired landing page |
| `/about` | About Dr. Joshi |
| `/treatments` | Treatments listing |
| `/treatments/[slug]` | Individual treatment pages |
| `/success-stories` | Patient stories |
| `/blog` | Blog listing |
| `/blog/[slug]` | Blog posts |
| `/faqs` | FAQs |
| `/overseas` | Overseas patients |
| `/contact` | Contact + booking |

## Fonts
- **Headings:** Azeret Mono (Google Fonts — loaded via `next/font`)
- **Body:** Real Head Pro (self-hosted — add to `public/fonts/` if available, fallback is Helvetica Neue)
- **Buttons:** IBM Plex Mono (Google Fonts — loaded via `next/font`)
- **Legacy:** Inter, Cormorant Garamond (Google Fonts)

## Deploy
```bash
vercel --prod
```

## Contact
WhatsApp: +91 90753 90753
