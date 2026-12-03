# Framery Media

Landing page for Framery Media, social media marketing for small businesses. One static page, hosted on GitHub Pages.

## Edit content

Open `index.html` and scroll to the `<script>` near the bottom. Everything you'll usually change is in the arrays at the top:

- `CONFIG`: Cal.com booking link, Instagram and WhatsApp links
- `CLIENTS`: client logos (`assets/clients/`)
- `RESULTS`: result screenshots and numbers (`assets/results/`)
- `WORK`: posts, reels and ads for the "Our work" tabs (`assets/work/`)
- `VIDEO_TESTIMONIALS` and `TESTIMONIALS`: client testimonials (`assets/testimonials/`)

Put a file in the matching `assets/` folder, then add its path to the array, for example `img: "assets/results/bakery-reach.jpg"`.

## Publish

Every push to `main` deploys automatically through `.github/workflows/pages.yml`.

Live at https://framerymedia.github.io/framery.media/
