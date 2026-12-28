# Physical AI & Humanoid Robotics Textbook

[![CI](https://github.com/Sohail-AI-Architect/physical-ai-humanoid-robotics-textbook/actions/workflows/ci.yml/badge.svg)](https://github.com/Sohail-AI-Architect/physical-ai-humanoid-robotics-textbook/actions/workflows/ci.yml)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://physical-ai-humanoid-robotics-textb-two-zeta.vercel.app)
[![Docusaurus](https://img.shields.io/badge/Docusaurus-v3-3ECC5F?style=for-the-badge&logo=docusaurus&logoColor=white)](https://docusaurus.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

An AI-native textbook for **Physical AI & Humanoid Robotics**, built with **Docusaurus v3** and **React**. It pairs a structured 13-week robotics curriculum (ROS 2, Gazebo/Unity, NVIDIA Isaac, Vision-Language-Action models) with an in-page AI assistant that answers questions about the book, explains highlighted passages, and links every answer back to its source sections.

**Live demo:** https://physical-ai-humanoid-robotics-textb-two-zeta.vercel.app

## Try the demo

Start with the ROS 2 material, then compare the static textbook build with the optional retrieval backend. The two deploy independently.

[Open the demo](https://physical-ai-humanoid-robotics-textb-two-zeta.vercel.app) · [Inspect CI runs](https://github.com/Sohail-AI-Architect/physical-ai-humanoid-robotics-textbook/actions)

## Screenshots

| Home (dark) | Home (light) |
|---|---|
| ![Homepage in dark mode](docs/screenshots/home.png) | ![Homepage in light mode](docs/screenshots/home-light.png) |

| ROS 2 module (dark) | ROS 2 module (light) |
|---|---|
| ![ROS 2 module in dark mode](docs/screenshots/module-ros2.png) | ![ROS 2 module in light mode](docs/screenshots/module-ros2-light.png) |

| AI assistant (dark) | AI assistant (light) |
|---|---|
| ![AI assistant with citations in dark mode](docs/screenshots/chatbot.png) | ![AI assistant in light mode](docs/screenshots/chatbot-light.png) |

| Hardware requirements | Assessments & capstone |
|---|---|
| ![Hardware requirements](docs/screenshots/hardware.png) | ![Assessments and capstone](docs/screenshots/capstone.png) |

## What It Solves

A robotics syllabus spreads sensor theory, middleware, simulation and robot learning across unrelated tools, and learners rarely get an answer tied to the exact chapter they are reading. This project packages the whole path into one readable book and layers an assistant on top of it:

- **One curriculum, one navigation tree** — weekly chapters from Physical AI foundations through the VLA capstone.
- **Reading that answers back** — a floating AI orb opens a chat modal; highlighting any passage reveals an **Ask about this** action for a contextual explanation.
- **Answers you can verify** — responses cite the chapter and section they came from, with deep links back into the book.
- **Calm, accessible UI** — dark and light themes follow the OS preference, persist the reader's choice, and respect `prefers-reduced-motion`.

## Key Features

- **Structured textbook** — 10 Markdown pages across Introduction, ROS 2, Gazebo & Unity, NVIDIA Isaac, VLA & Capstone, plus hardware and assessment references.
- **AI assistant overlay** — lazy-loaded ChatBot with floating orb, session history, markdown rendering, syntax-highlighted code, and source citations.
- **Selected-text scope** — ask about a specific paragraph without leaving the page.
- **Auth and personalization UI** — optional sign-in/sign-up, profile page, and chapter personalize/translate actions wired to backend APIs.
- **Theme-aware design** — Infima colour tokens, polished typography and hover states, responsive cards, and a light-theme contrast pass for the chat modal.
- **SEO and sharing metadata** — canonical URL, Open Graph/Twitter tags, generated sitemap, and a 1200×630 social card at `/og.png`.
- **Optional services** — FastAPI RAG backend (Qdrant + Cohere + OpenRouter) and Express/Better Auth server, each with `.env.example`.
- **CI quality gate** — GitHub Actions runs TypeScript checking and a production Docusaurus build on every push and pull request.

## Curriculum

| Weeks | Module | Topics |
|---|---|---|
| 1–2 | Introduction to Physical AI | Embodied intelligence, sensor systems, foundations |
| 3–5 | Module 1: ROS 2 | Nodes, topics, services, URDF, robot nervous system |
| 6–7 | Module 2: Gazebo & Unity | Digital twins, physics simulation, sensor pipelines |
| 8–10 | Module 3: NVIDIA Isaac | GPU simulation, VSLAM, reinforcement learning, Jetson |
| 11–13 | Module 4: VLA & Capstone | Voice-to-action, autonomous humanoid capstone |

Course resources: `docs/hardware-requirements.md` and `docs/assessments-capstone.md`.

## Architecture

```mermaid
flowchart LR
    Reader[Reader in browser] --> Site[Docusaurus v3 textbook]
    Site --> Theme[React theme overlays]
    Theme --> Chat[ChatBot orb + modal]
    Theme --> Auth[AuthProvider + AuthModal]
    Theme --> Actions[Chapter personalize / translate]
    Chat -->|POST /api/chat| API[API_BASE_URL]
    Auth -->|session + profile| AuthAPI[AUTH_BASE_URL]
    Actions --> API
    subgraph Optional backend
      API[FastAPI RAG service<br/>backend/]
      API --> Qdrant[(Qdrant vectors)]
      API --> LLM[OpenRouter LLM]
      API --> DB[(Neon Postgres)]
      AuthAPI[Express + Better Auth<br/>auth-server/] --> DB
    end
    Site --> Static[static/ assets + og.png]
```

For the public demo, only the static Docusaurus site is deployed to Vercel. Chat, auth, and chapter actions light up when `API_BASE_URL` and `AUTH_BASE_URL` point at running services; without them the book remains fully readable.

## Tech Stack

| Layer | Choice |
|---|---|
| Docs framework | Docusaurus 3.9 (classic preset), MDX |
| UI | React 19, TypeScript strict, Infima CSS variables, CSS Modules |
| Content rendering | `react-markdown`, Prism syntax highlighting |
| CI | GitHub Actions, Node 20 |
| Hosting | Vercel (static build) |
| Optional API | FastAPI, Qdrant, Cohere embeddings, OpenRouter/Gemini, Neon Postgres |
| Optional auth | Express, Better Auth, PostgreSQL |

<details>
<summary>Blank configuration checklist</summary>

Copy only the settings you need into local environment files. Keep credentials outside Git.

| Template | Variable | Local value |
| --- | --- | --- |
| [.env.example](.env.example) | `SITE_URL` | |
| [.env.example](.env.example) | `BASE_URL` | |
| [.env.example](.env.example) | `API_BASE_URL` | |
| [.env.example](.env.example) | `AUTH_BASE_URL` | |

</details>

## Getting Started

### Prerequisites

- Node.js 20+ and npm
- Git

### Run locally

```bash
git clone https://github.com/Sohail-AI-Architect/physical-ai-humanoid-robotics-textbook.git
cd physical-ai-humanoid-robotics-textbook
npm ci
npm start
```

The site opens at http://localhost:3000 (under `/physical-ai-humanoid-robotics-textbook/` when `BASE_URL` is unset).

### Environment variables

Copy `.env.example` to `.env` only if you want to override the defaults:

| Variable | Purpose | Default |
|---|---|---|
| `SITE_URL` | Canonical site origin used for metadata and sitemap | Vercel URL in production |
| `BASE_URL` | Path prefix for the built site | `/` on Vercel |
| `API_BASE_URL` | RAG backend used by chat and chapter actions | Hugging Face Space fallback in `src/config/api.ts` |
| `AUTH_BASE_URL` | Better Auth server used by auth/profile UI | Hugging Face Space fallback |

No secrets live in the frontend repo. Backend keys belong in `backend/.env` and `auth-server/.env`, both based on their `.env.example` files.

### Build and preview

```bash
npm run typecheck
npm run build
npm run serve
```

On Vercel, `SITE_URL` is set to the production origin and `BASE_URL` to `/` automatically; `vercel.json` holds the build settings and disables deployments for `gh-pages`.

### Optional backend services

```bash
# RAG chatbot API (Python 3.11+)
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000

# Auth server (Node)
cd auth-server
npm install
npm run dev
```

See `backend/README.md` for ingestion, endpoints and the full environment table.

## Verification

| Check | Command | Status |
|---|---|---|
| TypeScript | `npm run typecheck` | passing locally |
| Production build | `npm run build` | passing locally |
| CI | `.github/workflows/ci.yml` | runs both on Node 20 |

## Security Notes

- Keep API keys, database URLs and auth secrets in untracked `.env` / `.env.local` files; commit only `.env.example` placeholders.
- The frontend never embeds provider keys; chat and auth requests go through `API_BASE_URL` and `AUTH_BASE_URL`.
- Auth sessions are issued by Better Auth over PostgreSQL; do not point the demo UI at production databases.
- All rendered book content is local Markdown. Treat model answers as untrusted text and keep citation links inside the site.

## Repository Structure

```text
docs/                  # Textbook Markdown content and screenshots
src/
  components/          # Homepage feature card component
  config/api.ts        # Resolves API base URL from site config
  css/custom.css       # Theme tokens, typography, cards, motion rules
  pages/               # Landing page and profile page
  theme/               # ChatBot, AuthForms, AuthProvider, ChapterActions
static/                # Logo, favicon, social card (og.png)
backend/               # Optional FastAPI RAG service
auth-server/           # Optional Express + Better Auth service
docusaurus.config.ts   # Site, navbar, footer, SEO metadata
sidebars.ts            # Book navigation
vercel.json            # Vercel build + gh-pages deployment guard
```

## License

MIT — see [LICENSE](./LICENSE).
