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
Without it the form opens the visitor's email app instead. Get a key at https://web3forms.com.
