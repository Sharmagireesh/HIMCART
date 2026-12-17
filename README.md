# HimCart website

Static site: plain HTML, CSS and JS, with no build step.

## Run it locally
```
cd ~/Desktop/Himcart
python3 -m http.server 8765
```
Open http://localhost:8765

## Pages
| File | What's on it |
|---|---|
| `index.html` | Home: orchard hero, story, the six features, the apps, tech stack, awards, CTA |
| `product.html` | Mobile, desktop and web apps in detail, grading, diseases, sensors, screenshot gallery |
| `achievements.html` | Prize ledger (₹ total is calculated automatically) and photo wall |
| `contact.html` | Team cards, contact options, contact form |

## Editing content
Almost everything lives in **`js/config.js`**:
- `links`: Play Store, LinkedIn, and **`email`**. Once an email is set, the contact form sends mail to it; until then it copies the message and opens LinkedIn.
- `achievements`: add or edit entries; the totals and counts update themselves.
- `team`: add personal LinkedIn/GitHub URLs and a photo (`assets/team/name.jpg`).

Images live in `assets/` (`images/`, `screenshots/`, `achievements/`, `team/`).
The logo is `assets/images/logo.svg`.
# HIMCART
