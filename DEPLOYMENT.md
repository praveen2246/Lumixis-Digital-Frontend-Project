# 🚀 Deployment Guide

This project is optimized for modern cloud hosting environments.

## 🛠️ Local Setup
1. Clone the repository.
2. Run `npm install`.
3. Run `npm run dev` (Vite 7 requires Node 20.19+).
4. For older environments, run `npm run build` followed by `npx serve -s dist`.

## 🌐 Production Deployment (Vercel/Netlify)
1. Link your GitHub repository.
2. Set Build Command: `npm run build`.
3. Set Output Directory: `dist`.
4. Ensure **SPA Routing** is enabled (Redirect all 404s to `index.html`).

## 📁 Repository Structure
```text
/
├── .github/          # CI/CD Workflows
├── docs/             # Technical Documentation
├── lighthouse/       # Performance Reports
├── public/           # Static Assets
├── src/              # Source Code
├── tests/            # Validation Files
└── package.json      # Dependencies
```
