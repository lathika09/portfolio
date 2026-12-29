# Lathika Kotian — Developer Portfolio

A production-ready Next.js App Router foundation for **Lathika Kotian**'s developer portfolio, targeting **Frontend Developer** and **Full Stack Developer** roles.

> **Current Stage:** Foundation and architecture setup only. Personal data, project case studies, social URLs, images, and the email provider integration are intentionally left as editable placeholders for subsequent development stages.

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router, Turbopack)
- **Language:** [TypeScript](https://www.typescriptlang.org/) (strict mode + `noUncheckedIndexedAccess`)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) with CSS custom properties
- **UI Primitives:** [shadcn/ui](https://ui.shadcn.com/) conventions (`class-variance-authority`, `clsx`, `tailwind-merge`, `@radix-ui/react-slot`)
- **Animations:** [Motion](https://motion.dev/) (`motion/react`) with global `reducedMotion="user"` support
- **Icons:** [Lucide React](https://lucide.dev/)
- **Validation:** [Zod](https://zod.dev/)
- **Code Quality:** ESLint (Next.js flat config + Prettier integration) & Prettier (`prettier-plugin-tailwindcss`)
- **Package Manager:** `npm`

## Prerequisites

- **Node.js:** `>= 20.9.0` (LTS recommended)
- **npm:** `>= 10.x`

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   ```bash
   cp .env.example .env.local
   ```

   Update `.env.local` with your local values. Never commit `.env.local` or secret keys.

3. **Start the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Development Commands

| Command                | Description                                                      |
| ---------------------- | ---------------------------------------------------------------- |
| `npm run dev`          | Starts the Next.js development server at `http://localhost:3000` |
| `npm run build`        | Builds the optimized production bundle                           |
| `npm run start`        | Starts the production server after running `npm run build`       |
| `npm run typecheck`    | Runs `next typegen` followed by strict `tsc --noEmit`            |
| `npm run lint`         | Runs ESLint across the repository                                |
| `npm run lint:fix`     | Runs ESLint and automatically fixes supported issues             |
| `npm run format`       | Formats all files with Prettier and sorts Tailwind classes       |
| `npm run format:check` | Checks formatting without modifying files                        |

## Environment Variables

See [`.env.example`](./.env.example) for the full template.

| Variable                    | Scope       | Description                                                            |
| --------------------------- | ----------- | ---------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`      | Public      | Canonical URL used for metadata, Open Graph, and `metadataBase`        |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public      | Optional public email address for display links                        |
| `NEXT_PUBLIC_ANALYTICS_ID`  | Public      | Optional analytics site identifier                                     |
| `CONTACT_EMAIL_TO`          | Server-only | Recipient email address for the `/api/contact` route                   |
| `CONTACT_EMAIL_FROM`        | Server-only | Verified sender address for your email provider                        |
| `EMAIL_API_KEY`             | Server-only | API key for your transactional email provider (e.g., Resend, Postmark) |
| `RATE_LIMIT_REDIS_URL`      | Server-only | Optional Redis/Upstash endpoint for contact form rate limiting         |
| `RATE_LIMIT_REDIS_TOKEN`    | Server-only | Optional Redis/Upstash token for contact form rate limiting            |

> Server-only variables must never use the `NEXT_PUBLIC_` prefix.

## Folder Structure

```text
.
├── public/
│   ├── images/
│   │   ├── og/          # Open Graph / social preview images
│   │   ├── profile/     # Profile / avatar photography
│   │   └── projects/    # Project screenshots and covers
│   └── resume/          # Resume PDF asset
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── contact/
│   │   │       └── route.ts    # Validated POST contact endpoint skeleton (returns 501 until configured)
│   │   ├── projects/
│   │   │   ├── [slug]/
│   │   │   │   └── page.tsx    # Dynamic project detail page (SSG via generateStaticParams)
│   │   │   └── page.tsx        # Projects listing page
│   │   ├── globals.css         # Tailwind CSS v4 import, design tokens, reduced-motion rules
│   │   ├── layout.tsx          # Root layout with Google Fonts, metadata, Navbar, Footer
│   │   ├── not-found.tsx       # Custom 404 page
│   │   └── page.tsx            # Foundational home page
│   ├── components/
│   │   ├── layout/             # Container, Navbar, Footer, MotionProvider
│   │   ├── projects/           # ProjectCard
│   │   ├── sections/           # Reserved for portfolio page sections
│   │   └── ui/                 # Button (shadcn/ui style), SectionHeading
│   ├── data/
│   │   ├── experience.ts       # Editable Experience, Education, SocialLinks & siteConfig placeholders
│   │   ├── projects.ts         # Editable project records and lookup helpers
│   │   └── skills.ts           # Editable skills and category labels
│   ├── lib/
│   │   ├── utils.ts            # cn() class merging helper and getSiteUrl()
│   │   └── validations.ts      # Zod schema for contact submissions
│   └── types/
│       └── index.ts            # Shared TypeScript interfaces
├── .env.example
├── .gitignore
├── .prettierignore
├── .prettierrc
├── components.json             # shadcn/ui configuration
├── eslint.config.mjs           # ESLint flat configuration
├── next.config.ts              # Next.js configuration
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

## Design System

Theme tokens are defined as CSS variables in [`src/app/globals.css`](./src/app/globals.css) and mapped into Tailwind v4 via `@theme inline`:

| Token                | Hex       | Usage                        |
| -------------------- | --------- | ---------------------------- |
| `--bg-primary`       | `#090B12` | Primary page background      |
| `--bg-secondary`     | `#101521` | Secondary surface / footer   |
| `--bg-card`          | `#151B29` | Cards and elevated surfaces  |
| `--accent-primary`   | `#7C3AED` | Primary accent (violet)      |
| `--accent-secondary` | `#3B82F6` | Secondary accent (blue)      |
| `--accent-highlight` | `#3FFFA3` | Highlight / eyebrow / status |
| `--text-primary`     | `#F8FAFC` | Primary text                 |
| `--text-secondary`   | `#94A3B8` | Muted / secondary text       |
| `--border-default`   | `#252D3D` | Borders and dividers         |

Typography is loaded via `next/font/google`:

- **Headings (`--font-heading`):** Space Grotesk
- **Body (`--font-sans`):** Inter
- **Technical labels (`--font-mono`):** JetBrains Mono

## Production Build

Run all checks locally before deploying:

```bash
npm run typecheck
npm run lint
npm run format:check
npm run build
npm run start
```

## Deploying to Vercel

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in the [Vercel Dashboard](https://vercel.com/new).
3. Vercel automatically detects Next.js and uses:
   - **Install Command:** `npm install`
   - **Build Command:** `npm run build`
   - **Output Directory:** `.next` (default)
4. Configure Environment Variables in **Project Settings → Environment Variables** (`NEXT_PUBLIC_SITE_URL`, and server-only contact variables once the email provider is connected).
5. Deploy. Subsequent pushes to the main branch trigger automatic production builds and preview deployments for pull requests.

## Next Steps Before Launch

- Replace placeholder records in `src/data/projects.ts`, `src/data/skills.ts`, and `src/data/experience.ts`.
- Add optimized profile, project, and Open Graph images under `public/images/` and your resume PDF under `public/resume/`.
- Implement the chosen email provider in `src/app/api/contact/route.ts` and add rate limiting/spam protection before exposing a public contact form.
- Build out the full portfolio sections under `src/components/sections/`.
- Add additional shadcn/ui components as needed using `npx shadcn@latest add <component>`.
