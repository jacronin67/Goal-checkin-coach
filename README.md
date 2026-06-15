# Goal Check-In Coach — Setup Guide (Vercel + Claude + ElevenLabs)

This version is fully AI-driven: each question, follow-up, and the final
summary are generated live by Claude based on what you actually say. Your
voice is converted to text by your browser (free, built in). The coach's
replies are spoken aloud using ElevenLabs.

Both your Anthropic (Claude) API key and your ElevenLabs API key are kept
secret on the server side — never visible to anyone using the site.

---

## What's in this folder

- `index.html` — the whole app (page, styling, logic)
- `api/coach.js` — hidden helper that runs the conversation via the Claude API
- `api/tts.js` — hidden helper that turns text into speech via ElevenLabs
- `vercel.json` — small config so the helpers have enough time to respond

---

## Step 1 — Get your API keys

### Anthropic (Claude) API key
1. Go to https://console.anthropic.com and create an account (this is
   separate from claude.ai — it's the developer/API console).
2. You'll need to add billing details and a small amount of credit
   (e.g. $5) — the API is "pay as you go".
3. Go to **API Keys** in the left-hand menu, click **Create Key**, and copy
   the key (it starts with `sk-ant-...`). Keep this private.

### ElevenLabs API key
1. Go to https://elevenlabs.io and create a free account (or log in).
2. Click your profile icon (top right) → **Profile + API key** (or
   **Settings**), and copy your **API key**.
3. (Optional) Pick a voice you like under **Voices**, click it, and copy its
   **Voice ID**. If you skip this, the app uses a pleasant default voice
   called "Rachel".

---

## Step 2 — Put the project on GitHub

GitHub stores your code so Vercel can deploy it. No command line needed.

1. Go to https://github.com and create a free account if you don't have one.
2. Click the **+** icon (top right) → **New repository**.
3. Name it something like `goal-checkin-coach`, then click
   **Create repository**.
4. On the new repo page, click **uploading an existing file**.
5. Drag in all the files and folders from this project — including the
   `api` folder with `coach.js` and `tts.js` inside it, and `vercel.json` —
   keeping the folder structure intact.
6. Click **Commit changes**.

---

## Step 3 — Deploy with Vercel

1. Go to https://vercel.com and sign up — choose **Continue with GitHub**
   to make the next step easier.
2. Click **Add New...** → **Project**.
3. Find and select the `goal-checkin-coach` repository, then click
   **Import**.
4. Leave the settings as they are (this project doesn't need a build step —
   Vercel auto-detects the `api` folder as functions) and click **Deploy**.
5. After a minute, Vercel gives you a live URL like
   `https://goal-checkin-coach.vercel.app`. That's your app!

At this point the page will load, but the coach won't be able to respond
yet (no questions will appear after clicking "Begin check-in") because the
API keys aren't set. Step 4 fixes that.

---

## Step 4 — Add your API keys (securely)

1. In Vercel, open your project, then go to **Settings → Environment
   Variables**.
2. Add the following variables one at a time (Name → Value), making sure
   each is available to **Production**:
   - `ANTHROPIC_API_KEY` → your Claude API key from Step 1
   - `ELEVENLABS_API_KEY` → your ElevenLabs API key from Step 1
   - `ELEVENLABS_VOICE_ID` → *(optional)* your chosen voice ID
3. Go to the **Deployments** tab, open the latest deployment, click the
   **⋯** menu, and choose **Redeploy** so the new settings take effect.

---

## Step 5 — Try it out

Open your Vercel URL on your phone or computer. Click **Begin check-in**,
allow microphone access if prompted, and the coach should speak the first
question aloud. Answer by typing or tapping the microphone — each question
afterwards is generated live based on your previous answers.

---

## Notes & costs

This setup has **two small running costs** (both "pay as you go" — no
subscriptions):

- **Anthropic (Claude) API** — each check-in makes around 7 short calls to
  Claude. With the default model (Claude Sonnet), a session typically costs
  a small fraction of a cent to a few cents. If you want it even cheaper,
  you can change `"model": "claude-sonnet-4-6"` to
  `"model": "claude-haiku-4-5-20251001"` in `api/coach.js` — slightly less
  nuanced, but noticeably cheaper.
- **ElevenLabs** — each check-in uses roughly 1,000–1,500 characters of
  speech. The free tier includes a monthly allowance that covers a good
  number of sessions; paid tiers are available if you use it a lot.

**Vercel** itself is free for personal projects like this.

To tweak how the coach behaves — its tone, the order of questions, how the
summary is written — edit the `SYSTEM_PROMPT` text near the top of
`api/coach.js`, then commit the change on GitHub. Vercel will redeploy
automatically.

To use a custom domain (e.g. `checkin.yourname.com`), go to
**Settings → Domains** in Vercel and follow the prompts.
