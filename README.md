# Noor-e-Rasm: digital wedding invitations

A complete business in one app: a shop of animated invitation designs, a customer dashboard where families build their card, personal guest links with RSVPs, manual payment checking (bank transfer, JazzCash, Easypaisa, international), and an admin panel to run it all.

The brand name, prices and payment accounts are all set from **Admin → Settings**, so you can rename it without touching code.

## What is inside

**Public site**
- Home page with a live card preview that updates as you type names
- Design shop with category filter and Rs / $ prices
- Design pages with the real card running inside a phone, plus a full-screen demo at `/demo/<slug>`
- SEO pages for Nikkah, Mehndi, Baraat, Walima, Dholki and birthday cards (`/invitations/<occasion>`)
- Pricing, questions, about, contact, terms, privacy

**Invitation engine** (`src/components/invite`)
- 7 layouts, each with its own opening animation:
  Mehrab (jaali doors), Darbar (velvet curtains), Floral (wax-sealed envelope), Mehndi (marigold strings), Modern (film-title type), Reel (customer photo with film leader), Party (gift box and confetti)
- Every layout takes any colour palette and font set, so one layout can become many designs. 14 designs are seeded.
- Bismillah and verse, English and Urdu (Nastaliq) wording, families, countdown, functions with directions and add-to-calendar, RSVP form, tap-to-call and WhatsApp contacts, background music
- Personal guest view: greeting by name, seats held, only the functions that guest is invited to
- A link per function (`/i/<slug>?f=<eventId>`)

**Customer dashboard** (`/dashboard`)
- Edit wording, functions, contacts, photo and music with a live phone preview
- Switch design at any time
- Guest list: paste a list, choose functions per guest, seats, see who opened, send each personal link on WhatsApp in one tap
- Replies: headcount per function, every reply, download as CSV
- Share: main link, link per function, QR code
- Activate: choose plan, pay by bank / JazzCash / Easypaisa with transaction ID or receipt upload, or request a payment link from abroad

**Admin** (`/admin`)
- Overview: revenue, payments waiting, live cards, customers, daily charts, best-selling designs
- Payments: view receipt and transaction ID, confirm (card goes live) or reject with a reason
- Designs: create and edit designs with a live preview (layout, 7 colours, 3 fonts, prices, featured, show/hide)
- Invitations: every card, change plan or status by hand (for cash payments, for example)
- Customers: list, make admin, set a new password
- Settings: business name, WhatsApp, add-on prices, bank and wallet accounts, announcement bar

## Tech

- Next.js 15 (App Router, server actions), React 19, Tailwind CSS 4
- SQLite through Node's built-in `node:sqlite` (Node 22.5 or newer). No database server to run.
- Fonts are self-hosted through Fontsource, so cards load fast in Pakistan and work without Google Fonts.
- Uploads (photos, music, receipts) are stored on disk under `DATA_DIR/uploads`.

All data lives in one folder (`./data` by default): `app.db` plus `uploads/`. Back up that folder and you have backed up the business.

## Run locally

```bash
npm install
cp .env.example .env    # set ADMIN_EMAIL and ADMIN_PASSWORD
npm run dev
```

Open http://localhost:3000. The admin account from `.env` is created on first start. Log in and go to `/admin`.

## Deploy on your server with Docker

```bash
git clone https://github.com/taimurkhaneth/card-website.git
cd card-website
cp .env.example .env              # fill in SITE_URL, ADMIN_EMAIL, ADMIN_PASSWORD
mkdir -p data && sudo chown -R 1001:1001 data
docker compose up -d --build
```

The app listens on `127.0.0.1:3100` (change `APP_PORT` in `.env`). Put Nginx or Caddy in front for HTTPS. A minimal Nginx site:

```nginx
server {
  server_name yourdomain.com;
  client_max_body_size 15m;   # music uploads
  location / {
    proxy_pass http://127.0.0.1:3100;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```

Then `sudo certbot --nginx -d yourdomain.com`.

To update by hand: `bash scripts/deploy.sh`. Data in `./data` is kept.

## Automatic deployment

The server checks GitHub every 30 seconds. When there is a new commit on `main`, it runs `scripts/deploy.sh`:

1. Pulls the new code (`.env` and `data/` are never touched)
2. Builds the new image. If the build fails, the site keeps running the old version.
3. Starts it and waits for the health check. If it is not healthy within two minutes, the previous version is restored.
4. A commit that failed is not retried until a newer one is pushed (`bash scripts/deploy.sh --force` retries it).

One-time setup on the server: `bash scripts/install-autodeploy.sh`.
Log: `/opt/dawatnama/deploy.log`. Pause: `systemctl stop dawatnama-deploy.timer`. Resume: `systemctl start dawatnama-deploy.timer`.

## Domain and HTTPS

Set the domain in `deploy/domain.conf` and push. Once the domain's A record points at the server, the auto-deploy timer runs `scripts/setup-domain.sh`, which adds an Nginx site for it, gets a Let's Encrypt certificate (renewed automatically by certbot), switches `.env` to `SITE_URL=https://...` and `COOKIE_SECURE=true`, and restarts the container. Other Nginx sites on the server are not touched.

## First things to do after deploying

1. Log in with your admin email and change the password (Admin → Customers → Set password).
2. Admin → Settings: business name, WhatsApp number, bank and wallet accounts, add-on prices.
3. Admin → Designs: adjust prices, hide designs you do not want, add your own.
4. Read through the FAQ, terms and privacy text (`src/components/site/Faq.tsx`, `src/app/(site)/terms`, `src/app/(site)/privacy`) and make the promises match how you will run the business.

## Adding a new design

Most new designs need no code: Admin → Designs → Add a design, pick a layout, set colours and fonts, save.

For a brand-new layout (a new opening animation and cover), add:
1. A cover in `src/components/invite/Covers.tsx`
2. An opening in `src/components/invite/Openings.tsx`
3. Styles under a `[data-layout="yourname"]` block in `src/components/invite/invitation.css`
4. The name to the `Layout` type in `src/lib/types.ts` and the list in `src/components/admin/TemplateForm.tsx` and `src/app/actions/admin.ts`
