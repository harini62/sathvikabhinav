# Sathvika & Abhinav – Wedding Invitation

A static website (HTML + CSS + JS). No build step, no dependencies.

## Customize
Open **config.js** and change names, dates, times, venues, Pellikuthuru / Haldi / Wedding events, the countdown date and the RSVP WhatsApp number. To change the artwork, replace `assets/bg.jpg` (portrait, ratio about 542:761).

## Publish free with GitHub Pages
1. Create a new repository on github.com (e.g. `wedding-invitation`).
2. Upload all files in this folder (keep the `assets` folder), or run:
   ```
   git init && git add . && git commit -m "invitation"
   git branch -M main
   git remote add origin https://github.com/<your-username>/wedding-invitation.git
   git push -u origin main
   ```
3. In the repo: **Settings → Pages → Build and deployment → Deploy from a branch → main / (root) → Save**.
4. After about a minute your link is `https://<your-username>.github.io/wedding-invitation/`.

## Test locally
Just open `index.html` in a browser.
