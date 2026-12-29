# Remya C R portfolio
Needs Node.js 20.19+ or 22.12+.

    npm install
    npm run dev       # http://localhost:5173
    npm run build && npm run preview

## Deploy on Vercel
Push to GitHub, then in Vercel: Add New > Project > import the repo > Deploy (Vite is detected).
Or run `npx vercel`. `vercel.json` keeps page refreshes working.

## Edit
- Projects (cards, repo links, images): `src/data/projects.js` (images go in `public/images/`)
- Skills, experience, education: `src/data/profile.js`
- Resume: replace `public/resume.pdf`
- Colours: `src/index.css`
- Photo: save it as `public/images/profile.png` (transparent PNG works) and keep `photo: '/images/profile.png'` in `src/data/profile.js`
