# Framery Media

Landing page for Framery Media, social media marketing for small businesses. One static page, hosted on GitHub Pages.

## Edit content

Open `index.html` and scroll to the `<script>` near the bottom. Everything you'll usually change is in the arrays at the top:

- `CONFIG`: Cal.com booking link, Instagram and WhatsApp links
- `INDUSTRIES`: the scrolling industry ticker under the hero (no client names)
- `RESULTS`: result cards; screenshots in `assets/results/` are cropped to the numbers only
- `WORK`: ads, posts and reels for the "Our work" tabs (`assets/work/{ads,posts,reels}/`), as `[file name, width, height, label]`
- `SHOTS`: client chat screenshots in `assets/testimonials/`, shown raw; blur every client name and any agency name before adding

Put a file in the matching `assets/` folder, then add it to the array. Keep images under ~300 KB and videos under ~10 MB.

## Publish

Every push to `main` deploys automatically through `.github/workflows/pages.yml`.

Live at https://framerymedia.github.io/framery.media/
