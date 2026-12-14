# WordArt permanent asset library
Add PNG, JPG/JPEG, WebP, GIF or AVIF images to the indicated folders. Subfolders become categories. Use PNG with true alpha for subject and logo cutouts. Images in this repository and deployed site are public/site-accessible; do not add private photos. Uploading through the browser instead keeps images local to that session.
- logos/ : additional logos (built-in Q&A and Go!! use existing root images)
- subjects/somchai/, subjects/presenters/ : people
- backgrounds/studio/, backgrounds/gradient/, backgrounds/lifestyle/ : background imagery
- textures/, overlays/ : image layers
- fonts/ : licensed WOFF2, WOFF, TTF or OTF fonts
Vercel runs `node scripts/build-wordart-assets.cjs` at build time. For local static hosting run that command after adding assets. The generated assets/manifest.json is the runtime index. Commit new assets to develop, then merge/deploy. Only the listed image/font file types are indexed; filenames are encoded as local URLs.
