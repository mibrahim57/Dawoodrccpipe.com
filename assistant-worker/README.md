# Dawood Pipe Assistant – Cloudflare Worker (AI mode)

The website (GitHub Pages, static export) cannot run server code, so the AI
backend for the Dawood Pipe Assistant runs here, as a separate Cloudflare
Worker. It is **not** part of the Next.js build.

- Without this Worker, the assistant runs in **Guided mode** (rule-based, no
  backend). Nothing breaks.
- With this Worker deployed and `NEXT_PUBLIC_ASSISTANT_URL` set at build time,
  free-typed questions go to Claude. If the Worker errors or takes longer than
  8 seconds, the website silently falls back to Guided mode.

## What it does

- `POST /` with `{ "messages": [{ "role": "user" | "assistant", "content": "..." }] }`
- Returns `{ "reply": "...", "recommendation"?: { "class": "III", "diameter_in": 24, "length"?: 350, "unit"?: "m" } }`.
  The website builds the recommendation card from its own pipe data, never from AI numbers.
- System prompt is built from `../app/data/pipe-data.json`, the same file the
  website uses. Edit pipe data there, then redeploy both the site and the Worker.
- Calls the Anthropic Messages API with `ANTHROPIC_API_KEY` (Worker secret, never
  in the frontend). Model: `ASSISTANT_MODEL` (default `claude-haiku-4-5`),
  `max_tokens` 600, `temperature` 0.3 (sent only to models that accept it).
- CORS allowed origins: `https://dawoodrccpipe.com`, `https://www.dawoodrccpipe.com`,
  `http://localhost:3000`. Requests from any other origin get 403.
- Protection: 20 messages per 10 minutes per IP, max 1,000 characters per message,
  only the last 12 messages are sent to the model. Never gives prices.

## Deploy (step by step)

You need a free Cloudflare account and an Anthropic API key
(https://console.anthropic.com → API Keys).

```bash
# 1. From the repository root
cd assistant-worker

# 2. Install Wrangler (Cloudflare's CLI) locally
npm install

# 3. Log in to Cloudflare (opens a browser)
npx wrangler login

# 4. Store the Anthropic API key as a secret (paste it when prompted)
npx wrangler secret put ANTHROPIC_API_KEY

# 5. Deploy
npx wrangler deploy
```

Wrangler prints the Worker URL, for example
`https://dawood-pipe-assistant.<your-subdomain>.workers.dev`. Keep it for the next step.

Optional:

- Change the model: edit `ASSISTANT_MODEL` in `wrangler.toml` and redeploy.
  `claude-haiku-5-5` is the current, cheaper Haiku; temperature is left out
  automatically for it.
- Burst rate limit: uncomment the `[[ratelimits]]` block in `wrangler.toml`.
- Live logs: `npx wrangler tail`.

## Connect the website to the Worker

### Local (localhost:3000)

Create `.env.local` in the repository root (it is git-ignored):

```
NEXT_PUBLIC_ASSISTANT_URL=https://dawood-pipe-assistant.<your-subdomain>.workers.dev
```

Restart `npm run dev`.

### Production (GitHub Pages)

`NEXT_PUBLIC_*` values are baked in at build time, so the GitHub Actions build
needs the URL:

1. GitHub repo → **Settings → Secrets and variables → Actions → Variables** tab
   → **New repository variable**
2. Name: `NEXT_PUBLIC_ASSISTANT_URL`, Value: your Worker URL → **Add variable**
3. Re-run the deploy workflow (push to `main`, or **Actions → Deploy to GitHub
   Pages → Run workflow**).

The workflow already passes it to the build step:

```yaml
- name: Build site
  run: npm run build
  env:
    NEXT_PUBLIC_ASSISTANT_URL: ${{ vars.NEXT_PUBLIC_ASSISTANT_URL }}
```

The site's Content-Security-Policy automatically allows the Worker's origin when
this variable is set. If the variable is empty, the site uses Guided mode.

## Test the Worker

```bash
curl -X POST https://dawood-pipe-assistant.<your-subdomain>.workers.dev \
  -H "Origin: http://localhost:3000" \
  -H "Content-Type: application/json" \
  -d '{"messages":[{"role":"user","content":"Road culvert ke liye 24 inch pipe chahiye, 350 metre"}]}'
```
