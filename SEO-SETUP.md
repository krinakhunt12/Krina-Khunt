# SEO, GEO, AEO, AIO and SXO setup for krinakhunt.in

## Keys and IDs

| Name | Where it comes from | Where it goes | Secret? | Status |
|---|---|---|---|---|
| Google verification | Search Console → HTML tag | `src/app/layout.tsx` | No | Already in the code |
| Bing verification `3C46694D576BCEA01C0E544C29580344` | Bing Webmaster Tools | `src/app/layout.tsx` and `public/BingSiteAuth.xml` | No | Added; live after deploying |
| Bing CNAME `7d755b10e0735e320d1f2061f0ce6721` → `verify.bing.com` | Bing Webmaster Tools | Cloudflare DNS | No | Optional third method, **not added** |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare → Turnstile | Cloudflare build variable | No | **You add** |
| `NEXT_PUBLIC_TURNSTILE_SECRET_KEY` (or `TURNSTILE_SECRET_KEY`) | Cloudflare → Turnstile | Worker secret | Yes | **You add** |
| `ADMIN_EMAIL` | The email you sign in to `/admin` with | Worker secret | Yes | **You add** |
| `ADMIN_PASSWORD` | You choose it | Worker secret | Yes | **You add** |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | web3forms.com | Cloudflare build variable | No | Used by the contact form |

Build variables: Worker → Settings → Build. Secrets: Worker → Settings → Variables and Secrets.
Never write a secret into this file or commit it.

## The checklist, after deploying

1. **Google Search Console** (search.google.com/search-console): add `https://krinakhunt.in`. The verification tag is already on the site, so press Verify.
2. **Sitemap**: in Search Console → Sitemaps, submit `https://krinakhunt.in/sitemap.xml`. It lists every page, project and article.
3. **llms.txt**: published at `https://krinakhunt.in/llms.txt`, built from the site's data. It is a proposed convention; Google says it does not use it, and other AI tools have not committed to it.
4. **Open Graph**: every page has a title, description and image. Check with the LinkedIn Post Inspector (linkedin.com/post-inspector) or by sending yourself a WhatsApp link.
5. **Bing Webmaster Tools** (bing.com/webmasters): after deploying, press **Verify** (XML file or meta tag), then submit the same sitemap.
   If you would rather verify by DNS: Cloudflare → krinakhunt.in → DNS → Add record, type `CNAME`,
   name `7d755b10e0735e320d1f2061f0ce6721`, target `verify.bing.com`, proxy status **DNS only**. One method is enough.

Also in Cloudflare:

- Caching → Configuration → **Crawler Hints**: turn on, so Bing and others hear about changes sooner (IndexNow).
- Add `www.krinakhunt.in` as a custom domain on the Worker, so it redirects instead of showing 404.
- Check that any "Block AI bots" setting is off, or it overrides `robots.txt`.

## What each term means here

| Term | Goal | What the site does |
|---|---|---|
| SEO | Rank in Google and Bing | Titles, descriptions, canonical links, sitemap, structured data, a page per project |
| AEO | Be the direct answer to a question | Question-and-answer sections on About and Contact |
| GEO | Be cited by AI assistants | Answer bots allowed, `llms.txt`, plain factual text |
| AIO | Appear in Google AI Overviews | No special markup exists; it relies on ordinary SEO |
| SXO | Visitors from search find what they need | Fast static pages, clear project pages with links onward, mobile layout |

## AI bots

`src/app/robots.ts` lets bots that answer questions read the site, and blocks training scrapers
(GPTBot, ClaudeBot, CCBot, Google-Extended and others). Blocking `Google-Extended` also keeps the site out of
Gemini app grounding, though not out of Google Search. Remove a name from the list to allow it.

## What you should not expect

- Google updates the icon and title in results when it next crawls, which can take days or weeks.
- Nothing here guarantees a ranking. Links to the site from LinkedIn, GitHub profiles and project READMEs help, as does new writing.
