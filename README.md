# Md Mozaharul Islam — Portfolio

Personal portfolio website for **Md Mozaharul Islam** (AI Training Specialist · RLHF & Rubric-Based Evaluation · Bengali Localization · Multimodal QA), featuring the latest resume data, justified editorial typography, portrait image (`profile.png`), and direct PDF resume download (`Md_Mozaharul_Islam_Resume.pdf`).

## What's Included

- **Live React + Vite App** (`src/`, `index.html`, `public/profile.png`, `public/Md_Mozaharul_Islam_Resume.pdf`): Interactive portfolio with project highlight tabs, experience engagement filters, Resume preview & direct PDF download, and responsive layout.
- **Standalone Static GitHub Pages Files** (`docs/index.html`, `docs/profile.png`, `docs/Md_Mozaharul_Islam_Resume.pdf`, `docs/.nojekyll`): Ready to host directly on GitHub Pages without a build step.
- **Automated GitHub Pages Workflow** (`.github/workflows/deploy.yml`): Builds and publishes the Vite app whenever pushed to `main`.

---

## How to Upload to GitHub

### Option A: Upload Directly via GitHub Website
1. Create a new public repository on GitHub (for example, `portfolio` or `yourusername.github.io`).
2. Open the **`docs/`** folder and upload `index.html`, `profile.png`, `Md_Mozaharul_Islam_Resume.pdf`, and `.nojekyll` using **Add file → Upload files**, then click **Commit changes**.
3. Go to **Settings → Pages**, choose **Deploy from a branch**, select **`main`** and **`/ (root)`** (or **`/docs`** if pushing the full repository), and click **Save**.

### Option B: Push Full Project with Git
```bash
git init
git add .
git commit -m "Update portfolio from latest resume with PDF download"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```
Then open **Settings → Pages** and select **Source: GitHub Actions** or **Deploy from a branch → `main` → `/docs`**.

---

## Local Development

```bash
npm install
npm run dev
```
