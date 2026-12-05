# Deploying The Oak Cafe & Lounge Demo to GitHub Pages

This project is pre-configured for automatic **GitHub Pages** deployment via GitHub Actions (`.github/workflows/deploy-pages.yml`) with a static client-side demo mode so reservations, menu filtering, cart calculations, delivery checkout, and English/Arabic (RTL) switching all work without a backend server.

## 1. Push to a GitHub Repository

```bash
git init
git add .
git commit -m "Initial commit: The Oak Cafe & Lounge demo"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## 2. Enable GitHub Pages

1. Open your repository on GitHub and go to **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. The **Deploy The Oak Cafe Demo to GitHub Pages** workflow runs automatically on every push to `main` (or trigger it manually under the **Actions** tab).
4. Once complete, share your live client demo URL:
   `https://<your-username>.github.io/<your-repo>/`

## Local Static Export Test

```bash
NEXT_PUBLIC_BASE_PATH="/the-oak-cafe" npm run build:pages
```

This generates the static bundle in `out/` (including `.nojekyll` and all local photos under `out/images/`).
