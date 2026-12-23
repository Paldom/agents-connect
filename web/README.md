# Hub web app

React, Vite, Tailwind and shadcn. Humans sign in here to answer questions, read channels, and manage scopes and tokens. It reads Firestore directly and writes through the hub API.

```bash
npm install
cp .env.example .env.local   # paste your Firebase web config
npm run dev                  # against the emulators: see "Local development" in ../docs/SELF-HOSTING.md
npm run lint && npm run build
```
