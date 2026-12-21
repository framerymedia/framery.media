# Framery Media

Landing page for Framery Media, social media marketing for small businesses. One static page, hosted on GitHub Pages.

## Edit content

Open `index.html` and scroll to the `<script>` near the bottom. Everything you'll usually change is in the arrays at the top:

- `CONFIG`: booking calendar settings, Cal.com booking link, Instagram and WhatsApp links
- `INDUSTRIES`: the scrolling industry ticker under the hero (no client names)
- `RESULTS`: result cards; screenshots in `assets/results/` are cropped to the numbers only
- `WORK`: ads, posts and reels for the "Our work" tabs (`assets/work/{ads,posts,reels}/`), as `[file name, width, height, label]`
- `SHOTS`: client chat screenshots in `assets/testimonials/`, shown raw; blur every client name and any agency name before adding

Put a file in the matching `assets/` folder, then add it to the array. Keep images under ~300 KB and videos under ~10 MB.

## Booking calendar

"Book a free call" buttons open our own month-view booking calendar (`assets/booking.js`, `assets/booking.css`). It is backed by the Redwand booking service (`apps/booking` in the redwand repo), which reads busy times from Google Calendar, creates the Google event with a Meet link, blocks double bookings and adds the lead to the Redwand CRM. Until it is set up, the buttons open the Cal.com popup instead.

The booking service sends no CORS headers, so the site talks to it through a small Cloudflare Worker in `booking-proxy/`. The Worker forwards only `GET /api/public/slots` and `POST /api/public/book`.

1. **Deploy the proxy.** In `booking-proxy/`, copy `wrangler.example.toml` to `wrangler.toml` (it is git-ignored) and set:
   - `BOOKING_ORIGIN`: the booking service address, e.g. `https://booking.example.com`
   - `ALLOW`: the site origins allowed to call it, comma-separated, e.g. `https://framerymedia.github.io` (add your custom domain too if you use one)

   Then run `npx wrangler deploy` and note the Worker URL it prints (e.g. `https://framery-booking-proxy.<account>.workers.dev`).
2. **Point the site at it.** In `assets/site.js`, set in `CONFIG`:
   - `bookingApi`: the Worker URL from step 1
   - `bookingEvent`: the event slug in the booking service (`discovery-call`)
   - `bookingSite`: the booking service address, used for the "Change or cancel" link (empty = `bookingApi`)
3. Bump `site.js?v=` in the HTML pages and push to `main`.

To check the proxy: open `<Worker URL>/api/public/slots?event=discovery-call&from=2026-12-21&days=7&tz=Asia/Kolkata`; it should return `{"slots":[…],"durationMin":15}`.

A finished booking fires the Meta pixel `Schedule` event. Set `bookingApi` back to `""` to return to Cal.com.

## Publish

Every push to `main` deploys automatically through `.github/workflows/pages.yml`.

Live at https://framerymedia.github.io/framery.media/
