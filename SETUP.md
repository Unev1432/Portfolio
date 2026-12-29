# Portfolio setup, clone, and deploy

This file lists what the portfolio uses, how to clone it, what `.gitignore` keeps out of Git, and how to host it on GitHub Pages, Render, Netlify, and Vercel.

The site is static. There is no build step, no `npm install`, and no backend.

Current GitHub repo: [https://github.com/Unev1432/Portfolio](https://github.com/Unev1432/Portfolio)

Default branch: `main`

## What we used

### Languages

| Language | Files | Role |
| --- | --- | --- |
| HTML5 | `index.html` | Page structure, sections, contact form, project modal |
| CSS3 | `css/style.css` | Colorful dark theme, layout, animation, responsive design |
| JavaScript | `js/main.js` | Particles, 3D hero tilt, skill logos, scroll reveals, project modal |

### Tools and services

| Item | Use |
| --- | --- |
| Python `http.server` | Local preview on port `5500` |
| Git | Version control, clone, and push |
| GitHub | Code host and GitHub Pages deploy |
| Google Fonts | Bebas Neue for headings, Outfit for body text |
| Devicon CDN | Skill logos from `cdn.jsdelivr.net` |
| Browser | Desktop and mobile check of the live page |

### External links already on the site

- LinkedIn: `https://www.linkedin.com/in/pullalacheruvu-venu-gopal-reddy`
- GitHub: `https://github.com/Unev1432`
- Resume: `assets/Venugopal-Reddy-Resume.pdf`

### Project files

```text
portfolio/
  index.html
  README.md
  SETUP.md
  .gitignore
  .nojekyll
  css/style.css
  js/main.js
  assets/
    Venugopal-Reddy-Resume.pdf
    portrait-collage.jpg
    hero-cutout-hd.jpg
    hero-hd.jpg
    about-hd.jpg
    contact-hd.jpg
    about-first-hd.jpg
    photos/photo-01.jpg ... photo-09.jpg
```

`.nojekyll` tells GitHub Pages to publish the HTML files as they are.

### Photos used on the live page

| File | Where it appears |
| --- | --- |
| `assets/hero-cutout-hd.jpg` | Top photo logo, preloader, and hero |
| `assets/hero-hd.jpg` | About |
| `assets/about-hd.jpg` | Craft |
| `assets/contact-hd.jpg` | Contact |

`assets/photos/` and `assets/portrait-collage.jpg` are the original source photos. `assets/about-first-hd.jpg` is an extra portrait.

## Local run

1. Open PowerShell.
2. Go to the project folder:

```powershell
cd c:\peak_development\portfolio
```

3. Start the local server:

```powershell
py -m http.server 5500
```

4. Open `http://127.0.0.1:5500`.

If `py` is missing, install Python from [https://www.python.org/downloads/](https://www.python.org/downloads/) and tick **Add python.exe to PATH**.

Stop the server with `Ctrl + C`.

## Git ignore

`.gitignore` tells Git which files stay local.

This project ignores:

- OS files such as `Thumbs.db` and `.DS_Store`
- Editor folders such as `.vscode/` and `.idea/`
- Logs, temp files, and cache
- Secret files such as `.env`
- `node_modules/`, `dist/`, and `build/` if those appear later
- Python cache folders from local tooling

Keep these files in Git:

- `index.html`
- `css/style.css`
- `js/main.js`
- `assets/` photos and resume PDF
- `README.md`
- `SETUP.md`
- `.gitignore`
- `.nojekyll`

After Git is on, check ignored files with:

```powershell
git status
```

Ignored files do not appear in the commit list.

## Current Git state

This folder is already a Git repository.

- Remote: `https://github.com/Unev1432/Portfolio.git`
- GitHub default branch: `main`
- Local branch in this folder: `venu`

Before you host, put the latest files on `main`:

```powershell
cd c:\peak_development\portfolio
git checkout main
git pull origin main
git status
```

If you still have new local changes:

```powershell
git add .
git commit -m "Update portfolio"
git push origin main
```

## Clone process

1. Open PowerShell.
2. Go to the folder where you want the copy:

```powershell
cd c:\peak_development
```

3. Clone:

```powershell
git clone https://github.com/Unev1432/Portfolio.git
```

4. Enter the cloned folder:

```powershell
cd Portfolio
```

5. Run the site:

```powershell
py -m http.server 5500
```

6. Open `http://127.0.0.1:5500`.

To get later updates:

```powershell
cd c:\peak_development\Portfolio
git pull origin main
```

## Shared host settings

Use these values on every platform:

| Setting | Value |
| --- | --- |
| Repository | `Unev1432/Portfolio` |
| Branch | `main` |
| Root folder | `/` or leave empty |
| Build command | leave empty |
| Publish / output directory | `.` |
| Start command | none |

`index.html` must stay at the top of the published folder.

## 1. GitHub Pages

GitHub Pages is free for this public repo. After it is on, the site URL is:

`https://unev1432.github.io/Portfolio/`

1. Open [https://github.com/Unev1432/Portfolio](https://github.com/Unev1432/Portfolio).
2. Sign in as `Unev1432`.
3. Click **Settings**.
4. In the left menu, click **Pages**.
5. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
6. Set **Branch** to `main`.
7. Set the folder to `/ (root)`.
8. Click **Save**.
9. Wait 1 to 10 minutes.
10. Refresh the Pages screen and click **Visit site**.
11. Open `https://unev1432.github.io/Portfolio/`.

If the page is blank, open the **Actions** tab and check the Pages workflow.

After that, every push to `main` updates the live site.

## 2. Render

Use a **Static Site**. A Web Service is for Django and other server apps.

1. Open [https://dashboard.render.com](https://dashboard.render.com).
2. Sign up or sign in. GitHub login is fine.
3. Connect GitHub if Render asks for it. Allow access to `Unev1432/Portfolio`.
4. Click **New**.
5. Click **Static Site**.
6. Select `Unev1432/Portfolio` and click **Connect**.
7. Fill the form:

| Field | Value |
| --- | --- |
| Name | `venu-portfolio` |
| Branch | `main` |
| Root Directory | leave empty |
| Build Command | leave empty |
| Publish Directory | `.` |

8. If Render tries to install packages, add environment variable `SKIP_INSTALL_DEPS` = `true`.
9. Click **Create Static Site** or **Deploy Static Site**.
10. Wait until the status is **Live**.
11. Open the `onrender.com` URL shown on the site page, for example `https://venu-portfolio.onrender.com`.

After that, every push to `main` redeploys the site.

## 3. Netlify

### Fast path: drag and drop

1. Open [https://app.netlify.com/drop](https://app.netlify.com/drop).
2. Sign in.
3. Drag the `c:\peak_development\portfolio` folder onto the page.
4. Wait for the deploy to finish.
5. Open the Netlify URL, for example `https://random-name.netlify.app`.

Drag and drop does not auto-update from GitHub. Use the GitHub path below for automatic deploys.

### GitHub path: automatic deploys

1. Open [https://app.netlify.com](https://app.netlify.com).
2. Sign in with GitHub.
3. Click **Add new project** or **Import an existing project**.
4. Choose **GitHub**.
5. Allow Netlify to access `Unev1432/Portfolio`.
6. Select `Unev1432/Portfolio`.
7. Set:

| Field | Value |
| --- | --- |
| Branch | `main` |
| Build command | leave empty |
| Publish directory | `.` |

8. Click **Deploy**.
9. Wait until the deploy is **Published**.
10. Open the site URL on the project page.

You can rename the site in **Site configuration** → **Site details**.

## 4. Vercel

1. Open [https://vercel.com/new](https://vercel.com/new).
2. Sign in with GitHub.
3. Import `Unev1432/Portfolio`.
4. Set:

| Field | Value |
| --- | --- |
| Framework Preset | Other |
| Root Directory | `./` |
| Build Command | leave empty, or turn Override on and leave it blank |
| Output Directory | `.` |
| Install Command | leave empty |

5. Click **Deploy**.
6. Wait until Vercel shows **Congratulations**.
7. Click **Visit** and open the `vercel.app` URL.

After that, every push to `main` creates a new production deploy.

CLI path, if you prefer the terminal:

```powershell
npm i -g vercel
cd c:\peak_development\portfolio
vercel login
vercel
vercel --prod
```

When the CLI asks questions, keep the defaults for a static site and set the output directory to `.`.

## After deploy

Check these on the live URL:

1. Hero photo and title load.
2. About, Skills, Experience, Projects, and Contact scroll correctly.
3. A project card opens the description modal.
4. LinkedIn opens `https://www.linkedin.com/in/pullalacheruvu-venu-gopal-reddy`.
5. GitHub opens `https://github.com/Unev1432`.
6. Resume downloads `assets/Venugopal-Reddy-Resume.pdf`.
7. The layout still works on a phone-width screen.

If CSS or photos fail to load, hard-refresh with `Ctrl + F5`. Confirm the host is publishing the repo root, with `index.html`, `css/`, `js/`, and `assets/` together.

## Update the live site later

```powershell
cd c:\peak_development\portfolio
git checkout main
git pull origin main
git add .
git status
git commit -m "Update portfolio"
git push origin main
```

GitHub Pages, Render, Netlify, and Vercel republish from that push when they are connected to `main`.
