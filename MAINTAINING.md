# Maintaining the ALIVE Presenter website

The website uses static HTML, CSS, and a small amount of JavaScript. It has no build step or package installation.

## Edit the content

- `index.html`, `vision.html`, and `features.html` cover the homepage, approved ministry copy, and application showcase.
- `download.html` holds the release information, Windows and Linux download links, verification disclosures, and bundled Bible editions. Confirm release claims against the release notes, the verification records, and owner-confirmed testing.
- `guides.html`, `booth-card.html`, `tuesday-trial.html`, `letter.html`, and `community.html` contain the volunteer and community material.
- `shoulders.html` contains the upstream acknowledgments. `workshop.html` contains the creative credits and AI-assistance disclosure.
- The navigation and footer are static HTML repeated across the main pages. Update each copy when changing a shared link. Keep page and asset links relative. The 404 document uses the published project prefix so its links also work from nested missing URLs.
- `assets/site.css` contains the shared palette, base layouts, and Booth Card print styles. `assets/launch.css` styles the homepage, story chapters, and screenshot viewer. `assets/launch.js` handles chapter navigation, workspace tabs, and the full-size screenshot dialog. `assets/volunteers.js` manages the print button and browser-only rehearsal progress.

## Update a release

In `download.html`, update the version, the Windows installer and two Linux download links, the checksums link, the release notes, and the install examples. Check the supported architectures, signing status, and verification disclosures against the release documentation. Update the homepage and guides if the platform options change. The other pages direct visitors to the Download page.

## Replace visuals

Keep the official mark at `assets/alive-mark.svg`. When replacing `operator.png`, `projection.png`, or `scripture-sermon.png`, capture it from the released application with demo data and regenerate the corresponding `*-screen.webp` rendition. Update the relevant alt text, captions, width, and height in `index.html` and `features.html`. Replace `assets/social.png` at 1200 × 630 if the branding changes. Keep each page’s `og:image` set to its public URL so social crawlers can resolve it.

The hero uses `hero-sanctuary.webp` (1672 × 941). The story uses `unseen-early.webp` and `unseen-serving.webp` (both 1536 × 1024), followed by `unseen-after.webp` (1672 × 941). The story frames use responsive crops. Keep the hero eager, the story images lazy-loaded, and the disclosure beneath the sequence. Check the cross and headline together at narrow widths.

## Update the English guides

Keep each lesson’s MP4, WebP poster and English WebVTT captions together in `assets/guides/`. In `guides.html`, keep the download link and player pointed at the same video. Update the duration, size and practice links if they change. Preserve the master PDF address and existing lesson anchors so shared links still work. Check captions, playback, offline downloads and the narrow layout.

## Preview locally

With Python installed, serve the static files. From the website root, run the command below and open [the local homepage](http://127.0.0.1:8765/).

```powershell
py -m http.server 8765 --bind 127.0.0.1
```

For a local check of the 404 page and its links, serve a parent directory that exposes the website folder as `alive-presenter`, then open `/alive-presenter/404.html`. This matches the published project path. For the Booth Card, use your browser’s print preview.

## Deploy only after owner acceptance

Confirm the final GitHub repository name and URL with the owner. Push this website repository to the agreed public repository. Open its **Settings → Pages**, select **Deploy from a branch**, and choose **main** and **/(root)**. Keep `.nojekyll` and `404.html` at the root. Use the published project URL shown under Pages, typically `https://OWNER.github.io/REPOSITORY/`. Open that URL and verify navigation, images, download destinations, a nested 404, and the social image before announcing the site.
