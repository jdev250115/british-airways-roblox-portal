# British Airways Roblox website

A Next.js 15 starter for a Roblox virtual airline: airline information, a Supabase-backed flight board, Better Stack status page embed, member support tickets, and owner-issued single-use access codes.

## 1. Requirements
- Node.js 20.9+
- Supabase project
- Better Stack public status page (optional until status page is configured)
- Vercel account

## 2. Install and run
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000.

## 3. Supabase setup
1. Create a Supabase project.
2. Open SQL Editor and run `supabase/schema.sql`.
3. Copy the Project URL and anon key from Project Settings → API.
4. Copy the service role key and put it only in `.env.local` as `SUPABASE_SERVICE_ROLE_KEY`.
5. Never add the service role key to a `NEXT_PUBLIC_` variable or commit `.env.local`.

## 4. Configure environment variables
Set all values from `.env.example` in `.env.local`. `OWNER_ADMIN_SECRET` must be a long random secret. Example generation:
```bash
openssl rand -base64 32
```
The owner page is `/owner`. Enter the secret, issue a code for a Roblox username, and send that code privately to the member. Codes expire after 30 days by default and can only be used once.

**Important security limitation:** this starter uses a shared owner secret and a browser-side member marker, not a full identity provider. The API validates the access code when redeeming it, but the support endpoints need production-grade signed sessions and rate limiting before launch. The member login creates a signed, HTTP-only, seven-day session cookie and ticket APIs bind requests to that session. The site still does not verify Roblox identity itself: an owner-issued code proves only that someone received the code, not that they own the named Roblox account. Add rate limiting/CAPTCHA and consider a full owner identity provider before a high-traffic public launch. Add CAPTCHA/rate limiting to login and ticket creation. The owner panel should also be protected by real owner authentication, not only a shared secret.

## 5. Add flights
Use Supabase Table Editor → `flights` → Insert row. Example:
- flight_number: `BA001`
- departure_airport: `EGLL`
- arrival_airport: `KJFK`
- departure_at: `2027-01-15T10:30:00Z`
- pilot_name: `Captain Example`
- status: `Scheduled`

The public flight board automatically displays future departures.

## 6. Better Stack
1. Create a Better Stack Status Page and configure the monitors/components you want to show.
2. Copy the public status page URL.
3. Set `NEXT_PUBLIC_STATUS_PAGE_URL` to that URL in `.env.local` and Vercel.
4. If the status page blocks embedding, use the “Open Better Stack status page” link instead.

## 7. Deploy to Vercel
1. Push this project to a GitHub repository.
2. Import the repository in Vercel.
3. Add the environment variables from `.env.example` under Project Settings → Environment Variables.
4. Deploy. Redeploy after changing environment variables.

## 8. Routes
- `/` home and airline information
- `/flights` upcoming flight board
- `/status` Better Stack status page
- `/login` member access-code redemption
- `/support` member ticket portal
- `/owner` owner tools for access codes and ticket replies

## Roblox identity note
This site does not ask for Roblox passwords and does not perform Roblox OAuth verification. An owner-issued code proves that someone received a code, but does not independently prove ownership of the Roblox account. Owners should distribute codes privately and verify usernames through your normal group process.
