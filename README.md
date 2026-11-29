# CodeMap

CodeMap is an AI-powered codebase explainer that helps developers understand unfamiliar projects in seconds.

**Live Demo:** [https://codemap-eight.vercel.app](https://codemap-eight.vercel.app)

![CodeMap Screenshot](CodeMap_Screenshot.png)

## Why I Built It

Every new hire has to learn a codebase they have never seen. Reading it file by file is slow, and it is hard to know where to start. CodeMap gives you the overview first: what the project does, how the main parts connect, which files matter, and what order to read them in.

## Try It

1. Open the [live demo](https://codemap-eight.vercel.app) and create a free account.
2. Paste the URL of any public GitHub repository.
3. Read the analysis, then use **Share** to get a public link anyone can open without an account.

The backend runs on a free hosting tier, so the first request can take a little longer while the server wakes up.

## Features

- AI-powered analysis of any public GitHub repository
- Focuses on the most important files so users get cleaner, faster, and more useful explanations
- Auto-generates architecture diagrams to visualize how a codebase fits together
- Lets users revisit past codebase analyses anytime without rerunning the same repo
- Makes it easy to share AI-generated repo explanations with teammates, classmates, or recruiters

## How It Works

1. **Read the URL.** The backend pulls the owner and repository name out of the GitHub link.
2. **List the files.** It asks the GitHub API for the full file tree of the default branch.
3. **Filter out the noise.** Dependency folders, build output, lock files, images, and anything over 100 KB are skipped.
4. **Pick the top 30 files.** Each remaining file gets a score. Root files, entry points such as `server.ts` or `package.json`, and files in `src/` score higher. Tests, docs, and deeply nested files score lower.
5. **Ask Claude.** The contents of those files go to the Anthropic Claude API with instructions to return an overview, a Mermaid architecture diagram, key files, setup steps, and a suggested reading order.
6. **Save and show.** The result is stored in PostgreSQL under the user's account, then rendered in the browser as formatted text with a live diagram.

Sending only the highest-scoring files keeps each analysis fast and focused, even on large repositories.

## What I Learned

Almost every major piece of CodeMap was new to me when I started. I had never used PostgreSQL, called an AI model from my own server, worked with the GitHub API, or generated diagrams with Mermaid. I learned each one as I built the feature that needed it.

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

## Deployment

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** Neon PostgreSQL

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