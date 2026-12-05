# Mufliha Ayakkodan: Portfolio Website

My personal portfolio. I'm a Senior Java Full-Stack Developer in Dubai, working toward AI integration with Java and Forward Deployed Engineering.

## What's on the site

A single page with these sections:

- **Home:** introduction, CV download and contact button
- **About:** background, education and industry focus
- **AI Journey:** where I'm starting from, what I use and where I'm heading
- **Projects:** short summaries of professional work
- **Skills:** main technologies
- **Contact:** email, LinkedIn and GitHub

It also has a light/dark mode switch and a layout that adjusts to phones.

## Built with

Plain HTML, CSS and JavaScript. There is nothing to install or build. Fonts are loaded from Google Fonts.

## Files

| File | What it does |
|---|---|
| `index.html` | The text, links and sections |
| `styles.css` | Colours, spacing and phone layout |
| `script.js` | The light/dark mode switch |
| `assets/` | The icon and the CV |
| `vercel.json` | Security settings, and asks search engines not to list the site |
| `.vercelignore` | Files that Vercel leaves off the website |
| `.gitignore` | Files that Git leaves out |

## Run it on your computer

Open a terminal in this folder and run:

```powershell
python -m http.server 5500 --bind 127.0.0.1
```

Then visit <http://localhost:5500>. Press `Ctrl+C` to stop. If a change doesn't appear, press `Ctrl+F5`.

## How to update the site

Make the change, save the file and check it on your computer first.

### Add something I'm learning

In `index.html`, find `Learning now` and add a line inside the list:

```html
<li>Name of the topic</li>
```

### Add a course

For the first course, paste this in `index.html` inside the AI Journey section, below the `learning-now` block:

```html
<div>
  <h3>Courses</h3>
  <div class="two-columns">
    <article class="project">
      <h3>Course name</h3>
      <p>Provider, month and year</p>
      <a href="https://link-to-your-certificate">View certificate</a>
    </article>
  </div>
</div>
```

For later courses, copy only the `<article>...</article>` part.

### Add a project

In the Projects section, copy one `<article>` and change the text:

```html
<article class="project">
  <h3>Project name</h3>
  <p>What it does and what I built.</p>
  <p class="tags">Java · Spring Boot</p>
  <a href="https://github.com/MUFLIHAA/repository-name">View code</a>
</article>
```

### Update the CV

Save the new PDF as `assets/Mufliha_Ayakkodan_CV.pdf`, replacing the old one.

Git ignores PDF files so that a private document isn't uploaded by mistake. Once the CV is ready to be public, add this line to `.gitignore`, below `*.pdf`:

```
!assets/Mufliha_Ayakkodan_CV.pdf
```

### Change a colour

Edit the values at the top of `styles.css`. Light and dark mode each have their own set.

## Publish with a private repository and Vercel

The code stays in a private GitHub repository. The website and the CV can still be seen by anyone who has the address.

Before the first deploy, include the CV (see "Update the CV"). Without it, the Download CV button won't work online.

First time only:

1. On GitHub, create an empty **private** repository named `portfolio`. Don't add a README or other files there.
2. In this folder, run these commands one at a time:

```powershell
git remote add origin https://github.com/MUFLIHAA/portfolio.git
git push -u origin main
```

3. Sign in at <https://vercel.com> with GitHub. Choose the free Hobby plan.
4. Add a new project and import `portfolio`. Give Vercel access to this repository only.
5. Set the framework preset to **Other**, leave the build settings empty and deploy.

For later updates:

```powershell
git add .
git status
git commit -m "Describe what changed"
git push
```

Vercel updates the website after each push.

### Search engines

The site asks search engines not to list it. To allow listing later, delete the `robots` line in `index.html` and the `X-Robots-Tag` line in `vercel.json`.

### Adding something from another website

The security settings only allow files from this site and Google Fonts. If you add an image, video or script from elsewhere, add that address to `Content-Security-Policy` in `vercel.json`.

## Before every publish

- Check the list from `git status`.
- Don't upload phone numbers, passwords, keys, or employer or customer information.
- Anything committed stays in the repository history, even if the file is deleted later.
