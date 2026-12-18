# Ilham Maslaw — Developer Portfolio

A responsive, static portfolio hub built with plain HTML, CSS, and JavaScript. Designed to introduce your work to recruiters and link out to your live projects and GitHub repositories.

## Run locally

1. Open this folder in Visual Studio Code.
2. Open `index.html` in your browser, or use the VS Code Live Server extension.
3. Edit the content and links before publishing.

## Important: add your real links

Open `assets/js/main.js` and replace the empty values in `portfolioConfig`:

- `email`: your professional email address
- `socials.github`: your GitHub profile URL
- `socials.linkedin`: optional LinkedIn profile URL
- `projects.pineapple.demo` and `.github`
- `projects.vault.demo` and `.github`
- `projects.sinsun.demo` and `.github`
- `projects.rihla.demo` and `.github`

The project link area displays links only when a valid public URL is entered. Until then, it shows a reminder to add the URL. Do not leave placeholder URLs in the final published version.

## Update your profile content

Edit `index.html` to update:
- Your professional summary
- Skills (only list technologies you can discuss honestly)
- Education and training dates
- Project descriptions and technology tags
- Location and contact details

Check the education dates and certificate names against your actual documents before publishing.

## Deploy to Netlify

### Option A — Drag and drop
1. Sign in to Netlify.
2. Open the Netlify dashboard and choose **Add new site** → **Deploy manually**.
3. Drag the entire `ilham-developer-portfolio` folder (or its ZIP contents after extraction) into the deploy area.
4. Netlify will publish the static site and provide a public URL.

### Option B — GitHub
1. Create a new GitHub repository, for example `ilham-developer-portfolio`.
2. Upload the contents of this folder to the repository root.
3. In Netlify, choose **Add new site** → **Import an existing project**.
4. Connect the repository.
5. Build command: leave blank. Publish directory: `.`

No build step, backend, or environment variables are required.

## Before sharing with recruiters

- Test every live demo and GitHub link in an incognito/private browser window.
- Check the layout on desktop and mobile.
- Confirm that demo accounts work, if a project requires login.
- Never expose passwords, API keys, secret tokens, or private user data.
- Make sure each project description reflects what you actually built.
- If a project is unfinished, label it clearly as a work in progress.
- Replace the sample email and GitHub URL.
