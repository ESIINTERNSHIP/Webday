# Webday

> **Any website you want — fixed price Rs 5,000.** Only Rs 500 first, the remaining Rs 4,500 when the website goes live.

A milky-white, mobile-first website for a fixed-price website service. English only. No build step, no frameworks — open it and it works.

## Features

- **63 live demos** for every business — each demo is a complete business website with real photos (hero, product/service cards, about), its own brand and colours, search and category filters, and a working cart or booking
- **Create Account with Google only** — no email/password signup, no password anywhere. The Google ID token is sent to the sheet backend, which verifies it server-side before saving the account to the Accounts tab. Profile is kept in memory only; sign out clears it
- **9 full example websites** that open inside the page, unchanged
- **Quick quiz** — 3 questions recommend the perfect demo
- **Order form → Google Sheet** via Apps Script — the customer adds their name, phone number and business details, and the owner contacts them. No phone number is shown on the website
- Animated stats, business ticker, FAQ search, confetti on order success
- Sticky mobile order bar, hamburger menu, back-to-top, scroll progress

## Security

- Strict Content-Security-Policy; the only external script is Google Identity Services
- All user input is rendered with `textContent` only (no HTML injection), with length limits and validation on every field
- Honeypot field on the order form; submit button disables while sending
- No cookies and nothing saved in the browser — profile lives in memory only
- Examples open in a sandboxed iframe; right-click and F12 / Ctrl+U are blocked on the page, in demos, and inside examples
- No passwords, keys or personal data in these files. The Google Client ID is a public identifier, not a secret

## Run it

```bash
python3 -m http.server 8000
# → http://localhost:8000
```

## Deploy to GitHub Pages

1. Push this folder to a GitHub repository.
2. **Settings → Pages → Source: Deploy from a branch → main / root → Save.**
3. The site is live at `https://<username>.github.io/<repo>/`.
4. Add that origin to the Google Client ID's Authorized JavaScript origins so Continue with Google works there.

## Customize — `js/main.js`

Everything to change is at the top of **`js/main.js`**:

```js
var CONFIG = {
  brand: "Webday",
  googleClientId: "....apps.googleusercontent.com",
  orderSheetUrl: "https://script.google.com/.../exec"
};
var PRICE = 5000;    // fixed price
var ADVANCE = 500;   // first payment
```

| What | Where |
|---|---|
| Brand, Google Client ID, sheet URL, prices | `js/main.js` (`CONFIG`) |
| Colors / theme | `css/style.css` (milky theme at the end) |
| Demo businesses, items and photos | `js/demos.js` (`DEMOS`), `assets/img/demos/` |
| Create Account (Google) | `js/account.js` |
| Example sites | `examples/*.html` |
| Quiz, ticker, stats, FAQ search | `js/extras.js` |

## Structure

```
├── index.html
├── css/style.css
├── js/
│   ├── main.js        # CONFIG, prices, text
│   ├── order-form.js  # validation + Google Sheet submit
│   ├── account.js     # Create Account — Continue with Google
│   ├── demos.js       # 63 real-website demos + cart/booking
│   ├── examples.js    # 9 example sites
│   └── extras.js      # quiz, stats, ticker, filters, confetti
├── assets/img/        # demo photos (3 per demo) + favicon
└── examples/          # 9 example websites
```

## Owner setup

Owner-only setup steps (GitHub Pages + Google Console) are in
[`SETUP.md`](SETUP.md) in the zip. That file is private — do not share it
or put its links on the website.

## License

[MIT](LICENSE)
