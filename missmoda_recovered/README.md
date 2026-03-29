# Miss Moda Recovered

This folder contains a recovered local copy of the public deployment from `https://missmodaclone-ot8hpkz9.manus.space/#`.

## What is included

- `index.html` from the public deployment
- The downloaded JS and CSS bundles from `/assets`
- `og-image.png` downloaded from the public metadata
- A minimal local static server in `server.js`

## What is not included

- The original git repository
- Backend code
- Private environment variables
- Database content
- Build configuration files
- Original readable React source files

The deployment exposed the frontend bundle, but the `.map` URLs fall back to the HTML page instead of serving real source maps. Because of that, this folder is a recovered runnable copy of the public site, not a full source restoration.

## Run locally

```bash
npm start
```

Then open `http://localhost:4173`.

## Notes

- The page was cleaned to remove Manus analytics and editor scripts.
- Some remote resources may still be requested by the deployed bundle if they were not embedded locally.
