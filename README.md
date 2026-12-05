# Elerie — Digital Portfolio

A responsive, JSON-driven personal portfolio website created for the IT 110 Final Project.

## Author
Elerie O. Ybanez Jr.

## Description
This portfolio introduces an Information Technology student, presents skills and education, and showcases class exercises and prototypes. The page content is loaded from `data/portfolio.json` using JavaScript `fetch()` and rendered dynamically into the page.

## Technologies
- HTML5
- CSS3 (Flexbox, CSS Grid, media queries)
- Vanilla JavaScript
- JSON
- GitHub Pages

## Features
1. JSON fetch, parsing, and dynamic rendering
2. Loading and readable error states
3. Responsive mobile navigation
4. Dark/light theme toggle
5. Project filters generated from project technologies
6. Back-to-top button
7. Active navigation section indicator
8. Responsive desktop, tablet, and mobile layouts

## Project structure
```text
Elerie_Ybanez_IT110_Portfolio/
├── index.html
├── README.md
├── data/
│   └── portfolio.json
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── profile.svg
    ├── project-enrollment.svg
    ├── project-api.svg
    └── project-database.svg
```

## Run locally
Because the website uses `fetch()`, open it through a local development server instead of double-clicking `index.html`.

In VS Code, open the project folder and use the Live Server extension, or run:
```bash
python -m http.server 5500
```
Then visit `http://localhost:5500`.

## Customize before submission
1. Open `data/portfolio.json`.
2. Replace the sample email, social URLs, school name, education dates, and any other details with your real information.
3. Check that every project accurately describes work you completed. Replace links with your actual project links.
4. Add or replace images in the `images` folder and update their relative paths in the JSON.
5. Test the page after every JSON edit.

## GitHub Pages deployment
1. Create a **public** GitHub repository.
2. Upload the contents of this folder so `index.html` is in the repository root.
3. Commit with clear messages.
4. Open **Settings → Pages**.
5. Select **Deploy from a branch**, choose `main` and `/(root)`, then save.
6. After deployment, open the live URL and test JSON loading, images, links, and mobile layout.

## JSON modification demonstration
Add another object to the `projects` array in `data/portfolio.json` with `title`, `description`, `image`, `technologies`, and `link`. Save and refresh the page. The new project should appear without changing `index.html` or the rendering function.

## Acknowledgment
The illustrations in the `images` folder are original SVG graphics made for this student portfolio.
