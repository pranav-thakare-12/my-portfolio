# Pranav Dhananjay Thakare — Data Analyst Portfolio

Modern, responsive single-page portfolio built with **React**, **Vite**, **Tailwind CSS v4**, and **Framer Motion**.

## Quick Start (Local Development)

1. Open a terminal in `d:\Portfolio`:
   ```bash
   npm install
   npm run dev
   ```
   *(If your network uses a custom Windows root certificate, run `set NODE_OPTIONS=--use-system-ca` in CMD or `$env:NODE_OPTIONS="--use-system-ca"` in PowerShell before `npm install`.)*
2. Open the local URL printed by Vite (typically `http://localhost:5173`).

## Build for Production

```bash
npm run build
```

This generates an optimized static bundle inside `dist/`.

## Easy Customization

- **All personal details, projects, skills, metrics, links, and contact email**: edit [`src/data/portfolioData.js`](src/data/portfolioData.js).
- **Photo & Resume PDF**: replace `public/pranav-photo.jpg` and `public/Pranav_Thakare_Resume.pdf` (keep the same filenames, or update `photoUrl` / `resumeUrl` in `src/data/portfolioData.js`).
- **Contact Form**:
  - Works out of the box on **Netlify** via built-in Netlify Forms (`data-netlify="true"`).
  - Automatically falls back to opening the visitor's email client (`mailto:`) if no backend endpoint is set.
  - To receive submissions silently on **Vercel** or anywhere else, create a free form on [Formspree](https://formspree.io/) and paste your endpoint URL into `formEndpoint` inside `src/data/portfolioData.js`.

## Free Deployment (Vercel or Netlify)

### Option A: Deploy to Vercel
1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com), click **Add New → Project**, and import your repository.
3. Keep the detected **Vite** settings (Build Command: `npm run build`, Output Directory: `dist`) and click **Deploy**.

### Option B: Deploy to Netlify
1. Push this folder to GitHub (or drag-and-drop the `dist/` folder after running `npm run build`).
2. On [netlify.com](https://netlify.com), click **Add new site → Import an existing project** (or **Deploy manually**).
3. Build command: `npm run build` | Publish directory: `dist`.
4. Netlify Forms will automatically capture submissions from the Contact form.
