# NO/SAINT — Collection 001

## Run it on your computer
You need Node.js installed first: https://nodejs.org (LTS version)

In this folder, in a terminal:

    npm install
    npm run dev

Open the address it prints, usually http://localhost:5173

## Put it live
Build it:

    npm run build

That creates a dist folder. Drag the dist folder onto https://app.netlify.com/drop
or connect this project to Vercel / Netlify with:
  Build command: npm run build
  Publish directory: dist

## Notes
- src/App.tsx is the whole site. src/index.css is the styling and animation keyframes.
- Images live in src/assets.
- The bag is a demo. Checkout does not take payment.
