# Universal Subscription Nepal

React/Vite storefront and Express API adapted from Social Hub Oman. English and नेपाली, NPR prices, 42 catalog services, the original logo and all existing website themes.

The initial numeric prices are placeholders copied unchanged from Oman as requested; set actual Nepal prices before publishing. No Oman owners, WhatsApp numbers, emails, social links, credentials, private complaints, or database records were copied. Configure Nepal-specific contact details in Admin → Edit Services. Logo and existing wallpaper art are unchanged pending separate Nepal branding artwork.

## GoDaddy setup
Use a **new Nepal database**, not another store's database. Example database name: `universalsubscriptionnepal_db` (cPanel prefix allowed; GoDaddy-provided opaque `db_…` names supported). Set `DB_ENGINE=mysql`, database host, port, name, user and password, unique `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, and a dedicated absolute `DATA_DIR` outside the app. Follow the host TLS instructions; do not copy Oman credentials or storage paths. On a new empty database, the first boot seeds the 42 public catalog services exactly once; saved admin changes are never automatically overwritten. Do not set NEPAL_SETUP or NEPAL_SQLITE_PATH for a fresh store.

Run `npm ci`, `npm run build`, `npm start`. Verify the admin and prices in Preview, then configure contact details and the real Nepal domain before publishing. The existing logo is retained as requested.

## Development
`npm run dev`, `npm run lint`, `npm test`. Existing Ar-suffixed internal fields/DB columns now hold Nepali translations to preserve compatibility.
