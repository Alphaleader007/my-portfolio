// Vercel serverless function — emails contact-form submissions via Resend.
//
// Setup (one time):
//   1. Create a free account at https://resend.com using aeshwanth.venkidesh@gmail.com
//   2. Resend → API Keys → create one, copy it.
//   3. Vercel → Project → Settings → Environment Variables → add:
//        RESEND_API_KEY = <your key>
//   4. Redeploy. (With the default onboarding@resend.dev sender, Resend can deliver
//      to the address that owns the account — i.e. your Gmail — with no domain setup.
//      To send from your own domain later, verify it in Resend and change FROM_EMAIL.)

const TO_EMAIL = "aeshwanth.venkidesh@gmail.com";
const FROM_EMAIL = "Portfolio <onboarding@resend.dev>";

const isEmail = (s) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s);
const clean = (s, max) => String(s || "").trim().slice(0, max);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const body = req.body || {};
  if (body._hp) return res.status(200).json({ ok: true }); // honeypot: pretend success

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const type = clean(body.type, 80) || "General enquiry";
  const message = clean(body.message, 5000);

  if (!name || !email || !message)
    return res.status(400).json({ error: "Please include your name, email, and a message." });
  if (!isEmail(email))
    return res.status(400).json({ error: "That email address looks invalid." });
  if (!process.env.RESEND_API_KEY)
    return res.status(500).json({ error: "Email service isn't configured yet." });

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: [TO_EMAIL],
        reply_to: email,
        subject: `Freelance enquiry — ${name} (${type})`,
        text:
          `New freelance enquiry from your website\n\n` +
          `Name: ${name}\nEmail: ${email}\nProject type: ${type}\n\n${message}`,
      }),
    });

    if (!r.ok) {
      const detail = await r.text().catch(() => "");
      return res.status(502).json({ error: "Couldn't send the email right now. Please try again later.", detail });
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(500).json({ error: "Unexpected server error." });
  }
}
