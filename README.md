# Zomato Lite

Live at https://zomato-lite-2g.vercel.app

Food spot ratings and reviews that open on 2G. Pages are finished HTML with no scripts or image files. A first visit, with the one small font, is under 30 KB.

- `api/index.js`: every page and API call
- `lib/rules.js`: input checks, word checks and limits that need no database
- `lib/data.js`: every database read and write
- `lib/pages.js`: the HTML and styles
- `lib/art.js`: every drawing, the shop colours, and the sky that follows India time
- `public/baloo2.woff2`: Baloo 2 lettering, cut down to basic letters. Its licence is beside it
- `schema.sql`: the Neon Postgres tables

## Settings

| Name | Use |
| --- | --- |
| `DATABASE_URL` | Neon pooled connection for the `zomato_app` user |
| `APP_SECRET` | Scrambles visitor and network keys. Changing it signs moderators out and resets daily limits |
| `MODERATOR_CODE` | Signs in at `/moderate` |
| `CRON_SECRET` | Lets the daily clean-up run |

## Test

Load `schema.sql` into an empty Postgres database, then run `TEST_DATABASE_URL=... npm test`.
`npm run dev` starts the site at http://localhost:3000 with the settings above. Forms that set cookies need HTTPS or localhost.
