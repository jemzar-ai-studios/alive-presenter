# Maintaining the ALIVE Presenter website

The website uses static HTML, CSS, and a small amount of JavaScript. It has no build step or package installation.

## Edit the content

- `index.html`, `vision.html`, and `features.html` cover the homepage, approved ministry copy, and application showcase.
- `download.html` holds the release information, Windows download destinations, Honest Board, and bundled Bible editions. Confirm release claims against the release notes, the verification records, and owner-confirmed testing.
- `guides.html`, `booth-card.html`, `tuesday-trial.html`, `letter.html`, and `community.html` contain the volunteer and community material.
- `shoulders.html` contains the upstream acknowledgments. `workshop.html` contains the creative credits and AI-assistance disclosure.
- The navigation and footer are static HTML repeated across the main pages. Update each copy when changing a shared link. Keep page and asset links relative.
- `assets/site.css` contains the palette, responsive layouts, reveal transitions, reduced-motion support, and Booth Card print styles. `assets/reveals.js` starts the one-time scroll reveals on the homepage and Features page. `assets/volunteers.js` manages the print button and browser-only rehearsal progress.

## Update a release

In `download.html`, update the version in the release heading and Honest Board and replace the URLs for the installer, portable ZIP, checksums, source archive, and release notes. Update the filename in the PowerShell checksum example. Confirm the release requirements, unsigned status, and supported Bible editions from that release's documents. If Windows requirements change, update the platform text on the homepage too. The other pages direct visitors to the Download page.

## Replace visuals

Keep the official mark at `assets/alive-mark.svg`. When replacing `operator.png` or `projection.png`, use a genuine screenshot from the released application and update the relevant alt text, captions, width, and height in `index.html` or `features.html`. Replace `assets/social.png` at 1200 × 630 if the branding changes. Once the Pages URL is confirmed, set each page’s `og:image` to the final public URL for that artwork so social crawlers can resolve it.

The homepage keeps the original artwork until the approved photographs arrive. Place the WebP files below in `assets/` and update the matching `img` in `index.html`. Use the filename as a relative path, set the width and height attributes to the photo dimensions, and update story alt text to describe the delivered photo. Keep the hero alt text empty, its high fetch priority, and the story images lazy-loaded. The story frames maintain their 15:8 crop while loading.

| Slot | File | Export | Composition |
| --- | --- | --- | --- |
| Hero, quiet sanctuary | `assets/hero-quiet-sanctuary.webp` | 1920 × 1080, 16:9 | Dark foreground and quiet left side for text. Keep the warm focal point near center-right so it survives the mobile crop. |
| Some arrive early | `assets/story-arrive-early.webp` | 1500 × 800, 15:8 | Close-up of natural hands and realistic media equipment in soft morning light. |
| Some serve unseen | `assets/story-serve-unseen.webp` | 1500 × 800, 15:8 | Volunteer seen from behind at the console, with worship and warm stage light beyond. |
| Their service matters | `assets/story-service-matters.webp` | 1500 × 800, 15:8 | Empty sanctuary after the service, with warm residual light. |

Aim for a WebP budget of about 250 KB for the hero and 150 KB per scene. Check both desktop and mobile framing after swapping the files.

## Preview locally

From the website root, run this with installed Python and open [http://127.0.0.1:8765/](http://127.0.0.1:8765/).

```powershell
py -m http.server 8765 --bind 127.0.0.1
```

Check `/404.html` directly with this basic server. For the Booth Card, use your browser’s print preview.

## Deploy only after owner acceptance

Confirm the final GitHub repository name and URL with the owner. Push this website repository to the agreed public repository. Open its **Settings → Pages**, select **Deploy from a branch**, and choose **main** and **/(root)**. Keep `.nojekyll` and `404.html` at the root. Use the published project URL shown under Pages, typically `https://OWNER.github.io/REPOSITORY/`. Open that URL and verify navigation, images, download destinations, a nested 404, and the social image before announcing the site.
