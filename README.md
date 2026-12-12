# Shatak Garg — Personal Portfolio

A static, minimalist personal portfolio built with **React.js (JavaScript/JSX)**, **Vite**, **CSS3**, and **Lucide React**, designed for **Hospital Operations, Quality Management, and Healthcare Administration** roles and pre-configured for **GitHub Pages** deployment.

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml                # Automatic GitHub Pages deployment workflow
├── public/
│   └── assets/
│       ├── Shatak_Garg_CV.pdf        # Original downloadable CV PDF
│       ├── certificates/             # Place future certificate PDFs here
│       └── images/                   # Place optional profile.jpg headshot here
├── src/
│   ├── components/                   # Modular section components
│   │   ├── About.jsx
│   │   ├── Achievements.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Experience.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Interests.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   ├── Resume.jsx
│   │   ├── Skills.jsx
│   │   └── ThemeToggle.jsx
│   ├── data/
│   │   └── portfolioData.js          # Single source of truth for all editable copy & links
│   ├── hooks/
│   │   └── useScrollReveal.js        # Reduced-motion-safe reveal hook
│   ├── styles/
│   │   ├── global.css                # Light/Dark CSS variables & typography
│   │   └── components.css            # Editorial layout, buttons, cards & form styles
│   ├── utils/
│   │   ├── portfolioUtils.js         # Asset path resolution, form validation, filters
│   │   └── portfolioUtils.test.js    # Unit tests (node:test)
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
└── package.json
```

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Run unit tests:
   ```bash
   npx tsx --test src/utils/portfolioUtils.test.js
   ```
4. Build the production bundle:
   ```bash
   npm run build
   ```
   To preview the exact GitHub Pages subpath locally:
   ```bash
   VITE_BASE_PATH=/portfolio/ npm run build
   npm run preview
   ```

## Updating Content Without Editing Components

All portfolio content lives in **`src/data/portfolioData.js`**:

- **Add a Professional Portrait**: Save your headshot to `public/assets/images/profile.jpg`, then set `personal.profilePhoto` to `'assets/images/profile.jpg'`.
- **Replace CV PDF**: Overwrite `public/assets/Shatak_Garg_CV.pdf` keeping the same filename (or update `personal.resumeFile`).
- **Add External Certifications**: Add entries to `certifications.externalCredentials` and place certificate PDFs inside `public/assets/certificates/`.
- **Enable Personal Interests**: Set `interests.showSection = true` and add entries to `interests.items`.

## Deploying to GitHub Pages

This project is pre-configured for a GitHub repository named **`portfolio`** hosted at:

```text
https://YOUR_GITHUB_USERNAME.github.io/portfolio/
```

### Deployment Steps

1. Create a public GitHub repository named **`portfolio`**.
2. Push this project to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio release"
   git branch -M main
   git remote add origin https://github.com/YOUR_GITHUB_USERNAME/portfolio.git
   git push -u origin main
   ```
3. In your GitHub repository, open **Settings → Pages**.
4. Under **Build and deployment → Source**, select **GitHub Actions**.
5. Push any commit to `main` (or trigger the workflow manually under the **Actions** tab). GitHub Actions will build with `VITE_BASE_PATH=/portfolio/` and publish `./dist` automatically.

> If you rename the repository from `portfolio` to something else, update `VITE_BASE_PATH` in `.github/workflows/deploy.yml` and the fallback base path in `vite.config.js` to `/<your-repo-name>/`.
