# Deploying to Vercel

This is a static site (`index.html`) plus one serverless function (`api/contact.js`)
that emails contact-form submissions to your inbox via [Resend](https://resend.com).

## 1. Get a Resend API key (delivers the emails)
1. Sign up at https://resend.com using **aeshwanth.venkidesh@gmail.com** (this is the
   address every enquiry is delivered to).
2. **API Keys → Create API Key**, copy the value (starts with `re_…`).

> The function sends *from* `onboarding@resend.dev`, which Resend lets you use with no
> domain setup — it can deliver to the account owner's email (yours). Later, to send
> from e.g. `hello@yourdomain.com`, verify the domain in Resend and edit `FROM_EMAIL`
> in `api/contact.js`.

## 2. Deploy

### Option A — GitHub (recommended)
1. Push this folder to a GitHub repo.
2. https://vercel.com → **Add New… → Project** → import the repo.
3. Framework preset: **Other**. Root directory: the folder with `index.html`.
4. **Environment Variables** → add `RESEND_API_KEY` = your `re_…` key.
5. **Deploy**.

### Option B — Vercel CLI
```bash
npm i -g vercel
cd "My personal website"
vercel            # first run links/creates the project
vercel env add RESEND_API_KEY     # paste the key when prompted
vercel --prod     # deploy to production
```

## 3. Test
Open the deployed site → **Start a project** → submit. A "Message sent" confirmation
appears and the enquiry lands in your Gmail (Reply goes straight to the sender).

## Notes
- The form includes a honeypot and basic validation; the function re-validates server-side.
- Free Resend tier: 3,000 emails/month, 100/day — ample for enquiries.
- Locally (no serverless function), the form falls back to opening a pre-filled email draft.
