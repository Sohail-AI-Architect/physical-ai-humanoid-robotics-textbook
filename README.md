# Physical AI & Humanoid Robotics Textbook

[![CI](https://github.com/Sohail-AI-Architect/physical-ai-humanoid-robotics-textbook/actions/workflows/ci.yml/badge.svg)](https://github.com/Sohail-AI-Architect/physical-ai-humanoid-robotics-textbook/actions/workflows/ci.yml)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://physical-ai-humanoid-robotics-textb-two-zeta.vercel.app)
[![Docusaurus](https://img.shields.io/badge/Docusaurus-v3-3ECC5F?style=for-the-badge&logo=docusaurus&logoColor=white)](https://docusaurus.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

An AI-native textbook and learning platform for **Physical AI & Humanoid Robotics**, built with **Docusaurus v3**. The project combines a structured robotics curriculum (ROS 2, Gazebo/Unity, NVIDIA Isaac, VLA/capstone) with an integrated AI assistant UI and optional backend services for RAG chat and authentication.

**Live demo:** https://physical-ai-humanoid-robotics-textb-two-zeta.vercel.app

## Screenshots

| Home | Intro Chapter | ROS 2 Module |
|---|---|---|
| ![Homepage](docs/screenshots/home.png) | ![Intro chapter](docs/screenshots/intro.png) | ![ROS 2 module](docs/screenshots/module-ros2.png) |

| Hardware Requirements | Capstone | AI Assistant UI |
|---|---|---|
| ![Hardware requirements](docs/screenshots/hardware.png) | ![Capstone](docs/screenshots/capstone.png) | ![Chatbot UI](docs/screenshots/chatbot.png) |

## What’s Inside

### Book / module structure (10 markdown pages)

- **Introduction to Physical AI**
  - `docs/intro-physical-ai/index.md` — What Is Physical AI?
  - `docs/intro-physical-ai/week-1-2-foundations.md` — Week 1–2: Foundations of Physical AI & Embodied Intelligence
- **Module 1: ROS 2**
  - `docs/module-1-ros2/index.md` — Module overview
  - `docs/module-1-ros2/week-3-5-ros2-fundamentals.md` — Week 3–5: ROS 2 Fundamentals
- **Module 2: Gazebo & Unity**
  - `docs/module-2-gazebo-unity/index.md` — Simulation module overview
- **Module 3: NVIDIA Isaac**
  - `docs/module-3-nvidia-isaac/index.md` — NVIDIA Isaac module overview
- **Module 4: VLA & Capstone**
  - `docs/module-4-vla-capstone/index.md` — Vision-Language-Action & capstone module overview
- **Course resources**
  - `docs/hardware-requirements.md` — Hardware requirements
  - `docs/assessments-capstone.md` — Assessments & capstone
  - `docs/index.md` — Docs index

## Key Features

- **Docusaurus v3 textbook UI:** dark-mode learning interface, sidebar navigation, module pages, and course resources.
- **Integrated AI assistant UI:** chatbot/orb components in the frontend (`src/theme/ChatBot/*`).
- **Auth/profile UI components:** sign-in/sign-up modal, auth provider, navbar auth item, and profile page (`src/theme/Auth*`, `src/pages/profile.tsx`).
- **Chapter action components:** personalize/translate UI components under `src/theme/ChapterActions/*`.
- **Configurable backend endpoints:** frontend reads `API_BASE_URL` / `AUTH_BASE_URL` from Docusaurus custom fields/env.

## Architecture / Components

- **Frontend (this repo root):** Docusaurus + React + TypeScript textbook site.
- **Optional backend (`backend/`):** FastAPI RAG chatbot service (Cohere embeddings, Qdrant, OpenRouter/Gemini model) with its own `.env.example`.
- **Optional auth server (`auth-server/`):** Node/Express + Better Auth service with placeholder `.env.example`.

> The live Vercel demo serves the textbook frontend. Chat/auth features depend on backend service configuration and availability.

## Local Setup (Frontend)

```bash
npm install
npm start
```

The site runs locally with Docusaurus (default: http://localhost:3000).

## Environment Configuration

Copy `.env.example` to `.env` if you want to override defaults:

```bash
# .env.example
SITE_URL=https://physical-ai-humanoid-robotics-textb-two-zeta.vercel.app
BASE_URL=/

# Optional backend services
API_BASE_URL=http://localhost:8000
AUTH_BASE_URL=http://localhost:3001
```

Service-specific placeholders:
- `backend/.env.example` — RAG backend keys/config (Cohere, Qdrant, OpenRouter, DB)
- `auth-server/.env.example` — auth server DB/auth placeholders

## Verified Checks

```bash
npm run typecheck
npm run build
```

CI runs the same checks on Node 20 (`.github/workflows/ci.yml`).

## Repository Structure

```text
docs/                 # Textbook markdown content (modules/chapters/resources)
src/                  # Docusaurus theme/components/pages (chatbot, auth, profile, UI)
backend/              # Optional FastAPI RAG chatbot backend
auth-server/          # Optional Node/Better Auth server
static/               # Static assets
docusaurus.config.ts  # Site config
```

## License

MIT — see [LICENSE](./LICENSE).
