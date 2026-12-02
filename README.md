# Darien Suarez Perez — Portfolio

My personal portfolio website, built from scratch with React and Vite.

**Live site:** https://dsuar01.github.io

## About the design

The site is styled like an API: each section loads as a request, for example `GET /projects 200 OK`.

## Features

- Typing animation in the hero section
- Navbar that highlights the section you are reading
- Light and dark theme, saved in the browser
- Copy-email button
- Resume download
- Custom 404 page
- Responsive layout for mobile
- Respects the "reduce motion" accessibility setting

## Tech stack

- React
- JavaScript
- CSS
- Vite
- GitHub Actions (builds and deploys the site automatically to GitHub Pages on every push)

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Project structure

```
src/
  components/   React components, one per section
  data.js       All site content (projects, experience, education)
  App.jsx       Puts the sections together
  index.css     Colors and theme variables
  App.css       Layout and component styles
public/         Files served as-is (resume, 404 page)
```