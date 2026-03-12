# Study Hub BD

This project now includes a Vercel-powered admin panel to manage website content.

## Admin panel

- URL: `/admin`
- Purpose: edit website text and image URLs from one JSON editor

## Vercel setup (required)

1. In Vercel dashboard, connect a **Vercel KV** database to this project.
2. In project settings, add environment variable:
	- `ADMIN_PASSWORD` = your strong password
3. Redeploy.

## How it works

- Public pages load content from `/api/content`.
- Admin panel saves content with `PUT /api/content` (password protected).
- If KV is empty/unavailable, app falls back to built-in defaults from [shared/site-content.ts](shared/site-content.ts).

## Editable sections currently wired

- Header (logo, title, tagline, nav, CTA)
- Footer (company text, contact, social links, policy links)
- Home (hero, stats, service cards, destination cards, stories, CTA)
- About hero + registration link
- Services hero + service cards + registration link
- IELTS hero + registration links
- Japanese hero + registration links
- Destinations hero + countries + registration link
- Success Stories hero + story images/text + registration link
- Contact core details (address, phone, email, website, map) + registration links# uma
# uma
