# Mufliha Ayakkodan: Portfolio Website

My personal portfolio. I'm a Senior Java Full-Stack Developer in Dubai, working toward AI integration with Java and Forward Deployed Engineering.

Website: <https://muflihaa.github.io> (works after the first publish)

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

Keep that exact file name. Git ignores every other PDF, so that a private document isn't uploaded by mistake. Check the new CV for a phone number or private details before you commit it.

### Change a colour

Edit the values at the top of `styles.css`. Light and dark mode each have their own set.

## Publish with GitHub Pages

On a free GitHub account the repository must be **public**, so anyone can read the files and their history. Turn on two-factor authentication for the account.

First time only:

1. On GitHub, create an empty **public** repository named `MUFLIHAA.github.io`. Don't add a README or other files there.
2. In this folder, run these commands one at a time:

```powershell
git remote add origin https://github.com/MUFLIHAA/MUFLIHAA.github.io.git
git push -u origin main
```

3. In the repository, open **Settings**, then **Pages**. Choose **Deploy from a branch**, then `main` and `/ (root)`.
4. On the same page, check that **Enforce HTTPS** is on.

For later updates:

```powershell
git add .
git status
git commit -m "Describe what changed"
git push
```

The website updates a few minutes after each push.

### Search engines

The home page asks search engines not to list it. This doesn't cover the repository or the CV file. To allow listing of the page later, delete the `robots` line in `index.html`.

### Adding something from another website

The security rule only allows files from this site and Google Fonts. If you add an image, video or script from elsewhere, add that address to the `Content-Security-Policy` line near the top of `index.html`.

## Before every publish

- Check the list from `git status`.
- Don't upload phone numbers, passwords, keys, or private employer or customer information.
- Anything committed stays in the repository history, even if the file is deleted later.
