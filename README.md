# Umm E Aiman — Personal Portfolio

A responsive, dark technology-inspired personal portfolio for **Umm E Aiman**, a BS Artificial Intelligence student at Bahauddin Zakariya University (BZU), Multan.

> Where Curiosity Meets Artificial Intelligence.

## Built with

- HTML5
- CSS3
- Vanilla JavaScript
- Google Fonts (Manrope and DM Sans)

No framework, build step, API key or paid service is required.

## Run locally

1. Clone or download this repository.
2. Open `index.html` in a browser.

For a local development server, you can use the VS Code Live Server extension or run:

```bash
python -m http.server 5500
```

Then visit `http://localhost:5500`.

## Personal configuration

Open `script.js` and update the configuration at the top:

```js
const SITE_CONFIG = {
  githubUrl: "", // Add the verified GitHub profile URL.
  professionalEmail: "" // Add an email address only when confirmed.
};
```

The GitHub links remain hidden until a real profile URL is configured. The email note becomes a working `mailto:` link only after an email is supplied.

## Project status transparency

- **NEUROVERSE** is presented as an AI learning platform project with planned features.
- **FindIt** is presented as a digital product concept.
- **Personal Portfolio** is the portfolio website itself.

Planned functionality is not represented as completed software. No unverified repositories, awards, certificates, employment history, endorsements or statistics are claimed.

## Deploy to GitHub Pages

1. Push the project to a GitHub repository.
2. Open repository **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and `/(root)`, then save.
5. Wait for GitHub Pages to publish the site.

## Deploy to Vercel

1. Sign in to [Vercel](https://vercel.com/) with GitHub.
2. Select **Add New → Project** and import this repository.
3. Choose **Other** as the framework preset if prompted.
4. Leave the build command and output directory empty (static site).
5. Deploy.

## Accessibility and responsive design

- Semantic HTML landmarks and accessible navigation labels.
- Keyboard focus indicators.
- Mobile navigation with expanded state.
- Reduced-motion support through `prefers-reduced-motion`.
- Responsive layouts for mobile, tablet and desktop.
- No fake contact form or nonfunctional submit action.

## Final checks

- [ ] Add the verified GitHub profile URL in `script.js`.
- [ ] Add a professional email only when available.
- [ ] Check the LinkedIn profile link.
- [ ] Test navigation on mobile and desktop.
- [ ] Check layout at narrow mobile widths.
- [ ] Confirm all project status labels are accurate.
- [ ] Preview metadata and favicon after deployment.

## Repository structure

```text
.
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    └── favicon/
        └── ua.svg
```

---

© Umm E Aiman. Built with curiosity.