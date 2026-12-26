# krinakhunt.in

Portfolio built with Next.js (App Router), TypeScript and Tailwind CSS, hosted on Cloudflare Workers.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build the Cloudflare Worker
npm run preview  # build and run it locally in Cloudflare's runtime
npm run deploy   # publish the last build
npm run lint
```

Content lives in `src/constants.ts`; articles are in `src/data/posts.ts` and the skills table in `src/data/elements.ts`.

## Contact form

Copy `.env.example` to `.env.local` for local use. On Cloudflare, add `NEXT_PUBLIC_WEB3FORMS_KEY` as a **build** variable
(Worker → Settings → Build), because its value is written into the site when it is built.
The form always sends through Web3Forms. Without the variable, the build uses the key in `next.config.ts`. Get a key at https://web3forms.com.

## Admin (`/admin`): statistics and site colour

Visitors, page views, clicks, referrers, countries, devices and automated visits, stored as daily totals in a
Durable Object. No cookies; browsers that send Do Not Track or Global Privacy Control are not counted.
Set both secrets once, then open `https://krinakhunt.in/admin` and sign in:

```bash
npx wrangler secret put ADMIN_EMAIL
npx wrangler secret put ADMIN_PASSWORD
```

A sign-in lasts 8 hours. Five wrong passwords lock that address out for 15 minutes.

## Turnstile on the contact form

1. Cloudflare dashboard → Turnstile → Add widget, for `krinakhunt.in`, mode "Managed".
2. Add the **site key** as the build variable `NEXT_PUBLIC_TURNSTILE_SITE_KEY`.
3. Add the **secret key** to the Worker: `npx wrangler secret put TURNSTILE_SECRET_KEY`.

Set both or neither: with only the site key, the form refuses to send. Optionally also set a `WEB3FORMS_KEY` secret
and remove `NEXT_PUBLIC_WEB3FORMS_KEY`, so the access key is only handed out after the check.
Web3Forms itself cannot verify Turnstile on the free plan, so someone who already has the key can still post to it directly.

`npm run dev` skips statistics and Turnstile; use `npm run preview` to try them.

## Datadog (errors and page speed)

In Datadog: Digital Experience → Add an application → JavaScript. Add `NEXT_PUBLIC_DATADOG_CLIENT_TOKEN`,
`NEXT_PUBLIC_DATADOG_APPLICATION_ID` and `NEXT_PUBLIC_DATADOG_SITE` as Cloudflare **build** variables, then deploy.
It runs only for visitors who accept cookies. Real user monitoring is a paid Datadog product after the trial.

## SonarQube Cloud (code quality)

1. Sign in at sonarcloud.io with GitHub and import this repository.
2. In the project, turn **Automatic Analysis** off (Administration → Analysis Method), or the GitHub scan fails.
3. Create a token and save it in GitHub → Settings → Secrets and variables → Actions as `SONAR_TOKEN`.
4. Check the organization and project keys in `sonar-project.properties`.

### API security logs

The Worker reports refused and rate-limited requests, failed Turnstile checks, wrong `/admin` passwords and
errors to Datadog Logs (`service:krinakhunt-api`). Add `DATADOG_API_KEY` as a Worker **secret**, and `DATADOG_SITE`
too if your account is not on `datadoghq.com`. Without the key they appear only in Cloudflare's logs.
