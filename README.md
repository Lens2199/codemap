# CodeMap

CodeMap is an AI-powered codebase explainer that helps developers understand unfamiliar projects in seconds.

**Live Demo:** [https://codemap-eight.vercel.app](https://codemap-eight.vercel.app)

![CodeMap Screenshot](CodeMap_Screenshot.png)

## Features

- AI-powered analysis of any public GitHub repository
- Focuses on the most important files so users get cleaner, faster, and more useful explanations
- Auto-generates architecture diagrams to visualize how a codebase fits together
- Lets users revisit past codebase analyses anytime without rerunning the same repo
- Makes it easy to share AI-generated repo explanations with teammates, classmates, or recruiters

## Tech Stack

**Frontend**
- React
- TypeScript
- Vite
- Tailwind CSS
- React Router

**Backend**
- Node.js
- Express
- TypeScript
- PostgreSQL
- JWT authentication
- bcrypt password hashing

**Key Libraries & APIs**
- Anthropic Claude API — AI-powered code analysis
- Mermaid — architecture diagram rendering
- React Markdown — renders AI output as formatted text

## Setup

```bash
# 1. Clone the repo
git clone https://github.com/Lens2199/codemap.git
cd codemap

# 2. Backend setup
cd backend
npm install
```

Create a `.env` file in `backend/` with:
```
DATABASE_URL=your_postgresql_connection_string_here
JWT_SECRET=your_secret_key_here
GITHUB_TOKEN=your_github_token_here
ANTHROPIC_API_KEY=your_anthropic_api_key_here
```

```bash
npm run dev
```

```bash
# 3. Frontend setup (separate terminal)
cd frontend
npm install
```

Create a `.env` file in `frontend/` with:
```
VITE_API_URL=https://codemap-api.onrender.com
```

```bash
npm run dev
```