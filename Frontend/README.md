# Frontend (React + Vite)

This is a minimal React UI to compose queries for the Multi-Agent assistant.

Quick start:

```bash
cd Frontend
npm install
npm run dev
```

Notes:
- The backend in this repository is a terminal (CLI) program located in the `backend` folder. It does not expose an HTTP API yet.
- Use this frontend to compose queries and copy them to your clipboard, then paste into the backend terminal where the agents run.
- To integrate properly, add a small HTTP wrapper around the backend agents (future work).
