# Portfolio setup, clone, and deploy

This file lists what the portfolio uses, how to clone it, what `.gitignore` keeps out of Git, and how to deploy it.

The site is static. There is no build step, no `npm install`, and no backend.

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

### Photos used on the live page

| File | Where it appears |
| --- | --- |
| `assets/hero-cutout-hd.jpg` | Preloader and hero |
| `assets/hero-hd.jpg` | About |
| `assets/about-hd.jpg` | Craft |
| `assets/contact-hd.jpg` | Contact |

`assets/photos/` and `assets/portrait-collage.jpg` are the original source photos. `assets/about-first-hd.jpg` is an unused extra portrait.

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

After Git is on, check ignored files with:

```powershell
git status
```

Ignored files do not appear in the commit list.

## First Git setup on this computer

This folder is not a Git repository yet. Run these commands once, from the project folder.

1. Install Git from [https://git-scm.com/download/win](https://git-scm.com/download/win) if `git` is missing.
2. Create the repository:

```powershell
cd c:\peak_development\portfolio
git init
git add .
git status
git commit -m "Add Venugopal Reddy portfolio site"
```

3. On GitHub, sign in as `Unev1432`.
4. Create a new public repository named `portfolio`. Leave README, `.gitignore`, and license unchecked, because this folder already has those files.
5. Connect the local folder to GitHub and push:

```powershell
git branch -M main
git remote add origin https://github.com/Unev1432/portfolio.git
git push -u origin main
```

If GitHub asks you to sign in, complete the browser login, then run `git push -u origin main` again.

## Clone process

Use this after the repository exists on GitHub.

1. Open PowerShell.
2. Go to the folder where you want the copy:

```powershell
cd c:\peak_development
```

3. Clone:

```powershell
git clone https://github.com/Unev1432/portfolio.git
```

4. Enter the cloned folder:

```powershell
cd portfolio
```

5. Run the site:

```powershell
py -m http.server 5500
```

6. Open `http://127.0.0.1:5500`.

To get later updates:

```powershell
cd c:\peak_development\portfolio
git pull origin main
```

## How to deploy

This site deploys as static files. Upload the project root so `index.html` sits at the top of the published folder.

### Option 1: GitHub Pages (recommended)

1. Push the project to `https://github.com/Unev1432/portfolio` using the Git steps above.
2. Open the repository on GitHub.
3. Go to **Settings**.
4. Open **Pages** in the left menu.
5. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
6. Set **Branch** to `main` and folder to `/ (root)`.
7. Click **Save**.
8. Wait one to two minutes.
9. Open `https://unev1432.github.io/portfolio/`.

After that, every `git push` to `main` updates the live site.

If the page looks unstyled, hard-refresh with `Ctrl + F5`. The CSS and JS links use cache-bust query strings such as `css/style.css?v=github`.

### Option 2: Netlify

1. Open [https://app.netlify.com](https://app.netlify.com) and sign in.
2. Choose **Add new site** → **Deploy manually**.
3. Drag the `portfolio` folder onto the page.
4. Wait for the deploy to finish.
5. Open the Netlify URL it gives you.

To deploy from GitHub instead:

1. Choose **Add new site** → **Import an existing project**.
2. Connect GitHub and pick `Unev1432/portfolio`.
3. Leave the build command empty.
4. Set the publish directory to `.`
5. Click **Deploy**.

### Option 3: Vercel

1. Open [https://vercel.com](https://vercel.com) and sign in with GitHub.
2. Import `Unev1432/portfolio`.
3. Leave the framework as **Other**.
4. Leave the build command empty.
5. Set the output directory to `.`
6. Click **Deploy**.
7. Open the Vercel URL.

## After deploy

Check these on the live URL:

1. Hero photo and title load.
2. About, Skills, Experience, Projects, and Contact scroll correctly.
3. A project card opens the description modal.
4. LinkedIn opens `https://www.linkedin.com/in/pullalacheruvu-venu-gopal-reddy`.
5. GitHub opens `https://github.com/Unev1432`.
6. Resume downloads `assets/Venugopal-Reddy-Resume.pdf`.
7. The layout still works on a phone-width screen.

## Update the live site later

```powershell
cd c:\peak_development\portfolio
git add .
git status
git commit -m "Update portfolio"
git push origin main
```

GitHub Pages, Netlify, and Vercel republish from that push when the GitHub repository is connected.
