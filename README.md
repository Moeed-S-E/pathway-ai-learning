<div align="center">
  <br />
  <h1>🧭 Pathway</h1>
  <p>
    <strong>Turn what you want to learn into a path you can actually follow.</strong>
  </p>
  <p>
    <a href="#features">Features</a> •
    <a href="#tech-stack">Tech Stack</a> •
    <a href="#getting-started">Getting Started</a> •
    <a href="#architecture">Architecture</a>
  </p>
  <br />
  
  ![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
  ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
  ![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
  ![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
  ![License](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)
</div>

---

**Pathway** is a modern learning workspace built on the MERN stack. It gathers your scattered source material (docs, videos, links), uses Retrieval-Augmented Generation (RAG) to shape it into a concrete study roadmap, and keeps the next useful action in view. 

> *Less "where do I start?" More "I know what's next."*

## ✨ Features

- **📚 Bring your own context**: Drop in links and notes. Pathway grounds your roadmap purely in the materials you provide.
- **🗺️ Auto-Generated Roadmaps**: Turns a disorganized pile of links into a timeline with milestones, daily study blocks, and actionable tasks.
- **💬 Grounded Chat**: Ask questions directly to your study material without the distraction of new tabs.
- **🎨 Beautiful UI**: Crafted with React, Tailwind CSS, and Shadcn UI, featuring silky-smooth scroll-reveal animations and a pristine light mode experience.
- **⚡ Independent Workspaces**: Fully separated frontend (Vite) and backend (Express) for easy deployment and scaling.

## 📸 Gallery

<details>
<summary>Click to view screenshots of Pathway</summary>

<p align="center">
  <img src="docs/1.png" width="48%" />
  <img src="docs/2.png" width="48%" />
  <img src="docs/3.png" width="48%" />
  <img src="docs/4.png" width="48%" />
  <img src="docs/5.png" width="48%" />
  <img src="docs/6.png" width="48%" />
  <img src="docs/7.png" width="48%" />
  <img src="docs/8.png" width="48%" />
  <img src="docs/9.png" width="48%" />
  <img src="docs/10.png" width="48%" />
  <img src="docs/11.png" width="48%" />
  <img src="docs/12.png" width="48%" />
  <img src="docs/13.png" width="48%" />
</p>

</details>

## 🛠️ Tech Stack

### Client
- **React 18** (via Vite)
- **Tailwind CSS** + **Shadcn UI** for styling
- **Lucide React** for beautiful iconography
- **React Router** for seamless navigation

### Server
- **Express.js** + **TypeScript**
- **MongoDB** + **Mongoose** (Persists source sets, roadmaps, and chat history)
- **Groq API** (Powers the rapid roadmap generation and chat)
- **n8n** (Handles URL fetching, chunking, embedding, and vector retrieval)

## 🚀 Getting Started

Follow these steps to get your local development environment up and running.

### 1. Prerequisites
Ensure you have **Node.js** (v18+) and **pnpm** installed. You will also need a running instance of **MongoDB** and an API key from **Groq**.

### 2. Install Dependencies
Install everything once from the repository root:
```bash
# Clone the repository
git clone https://github.com/your-username/pathway.git
cd pathway

# Install workspace dependencies
pnpm install
```

### 3. Configuration
Copy the local configuration template and fill in your private keys.
```bash
cp docs/pathway.env.template .env
```
Update the `.env` file with your `MONGODB_URI`, `GROQ_API_KEY`, and webhook endpoints. **Never commit this file.**

### 4. Start Development Servers
Run the combined development command to boot both the Express API and the Vite React frontend simultaneously:
```bash
pnpm dev
```
The React frontend will be available at `http://localhost:5173` (or 5174).

---

## 🏗️ Architecture

Pathway operates as a unified workspace containing two independent applications:

```text
pathway/
├── client/                      # 🎨 React + Vite Frontend
│   ├── src/
│   │   ├── components/          # Reusable UI (Shadcn + Tailwind)
│   │   ├── pages/               # Landing, Overview, Roadmap, Chat
│   │   ├── context/             # Global Workspace State
│   │   └── services/            # API client bridging
│   └── package.json
│
├── server/                      # ⚙️ Express + MongoDB Backend
│   ├── src/
│   │   ├── controllers/         # Core business logic
│   │   ├── models/              # Database schemas (Mongoose)
│   │   ├── routes/              # API endpoints
│   │   └── services/            # External integrations (Groq, n8n)
│   └── package.json
│
├── n8n/                         # 🤖 Vector pipelines & workflows
└── pnpm-workspace.yaml          # Monorepo coordinator
```

### n8n Backend
Pathway uses n8n for vector ingestion and retrieval. The workflow export is available at [`n8n/pathway-rag.json`](n8n/pathway-rag.json). Simply import this into your n8n instance and configure the webhooks defined in your `.env`.

---

## 💻 Workspace Commands

If you prefer to run services independently, you can use the following commands from the root directory:

| Command | Action |
|---|---|
| `pnpm dev:client` | Runs only the React/Vite frontend. |
| `pnpm dev:server` | Runs only the Express API. |
| `pnpm check` | Runs TypeScript checks across both apps. |
| `pnpm build` | Builds `client/dist` and `server/dist`. |

---

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
