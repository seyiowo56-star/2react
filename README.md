# React + React Bootstrap + React Router starter

A three-page site (Home, About, Contact) built for beginners.

## Run it

```bash
npm install
npm run dev
```

Open the address Vite prints (usually http://localhost:5173).

## Folder guide

```
src/
├── main.jsx            Starts React and turns on the router
├── App.jsx             Navbar + routes + footer (the site's map)
├── index.css           Our colors and fonts, on top of Bootstrap
├── components/         Small reusable pieces (AppNavbar, Footer, CoffeeCard)
├── pages/              One file per page (Home, About, Contact)
└── data/siteContent.js Text, links and products in one place
```

## Add a new page

1. Create `src/pages/Pricing.jsx` that exports a component.
2. Add `<Route path="/pricing" element={<Pricing />} />` in `App.jsx`.
3. Add `{ to: "/pricing", label: "Pricing" }` to `navLinks` in `data/siteContent.js`.
"# 2react" 
