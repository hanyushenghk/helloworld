# Vite React TypeScript Starter

## Deploying the page to GitHub Pages

This project includes a GitHub Actions workflow at `.github/workflows/deploy.yml` that automatically deploys the built site to GitHub Pages.

### One-time setup

1. Push this repository to GitHub.
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Source: GitHub Actions**.

### Automatic deploys

- Every push to the `main` branch triggers deployment.
- You can also run the deployment manually from the **Actions** tab using **Deploy to GitHub Pages**.

### Local production build check

```bash
npm ci
npm run build
npm run preview
```

Then open the local preview URL shown in your terminal.
