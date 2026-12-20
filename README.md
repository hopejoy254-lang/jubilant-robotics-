# Jubilant Robots — Robotics & Coding for Kids

Business website for **Jubilant Robots**, founded by **HopeJoy Martin**.
Hands-on robotics, coding and electronics classes for children aged 6–16.
Bookings come straight to WhatsApp on **0187 393 872**.

Built with plain **HTML, CSS and JavaScript**. There's no build step.

## Files

| File | Purpose |
|------|---------|
| `index.html` | All the text and sections of the website |
| `style.css`  | Colours, layout, animations, mobile design, dark mode |
| `script.js`  | Interactive parts (menu, animations, project filter, price switch, WhatsApp booking form) |

## How the business makes money

The website sells six things. You can start with one or two and add more later.

| Income stream | Suggested price (KES) | Notes |
|---|---|---|
| Monthly classes (Explorer / Builder / Inventor) | 3,500 / 6,000 / 9,500 per month | Steady monthly income. 8 kids × 6,000 = 48,000 per group per month |
| Holiday bootcamps | 8,000 per child per week | April, August and December school holidays |
| Robot birthday parties | from 15,000 | Weekends; you bring robots to the party |
| School & club workshops | quote per school | After-school clubs can bring many children at once |
| Robot starter kits | from 4,500 | Buy kits in bulk and resell at a profit |
| Online coding lessons | set your own hourly rate | Only needs a laptop and internet |

All prices are suggestions. Change them in `index.html` (search for `KES`).

### Getting started on a small budget
1. **Learn first:** free courses on Scratch (scratch.mit.edu), Arduino and Python are online. Practise building 3–4 simple robots yourself.
2. **Start small:** buy 2–4 beginner Arduino or robot kits. Laptops can be borrowed, or you can start with Scratch on phones and tablets.
3. **Find a place:** a church hall, community centre, school classroom or your home on Saturdays.
4. **Offer the free trial class** (already on the website) to get your first families.
5. **Share your website link** on WhatsApp status, Facebook groups, school parent groups and church announcements.
6. **Post photos and videos** of kids' robots (with parents' permission). This is your best advertising.
7. **Approach schools** about after-school robotics clubs. One school can bring many students.

## Website Studio app (`studio/index.html`)

A tool for earning money by **making websites for local businesses**:

1. **Build a website:** choose the client's business type (salon, restaurant, shop, garage, church, school, hotel, farm), type in their details, and pick colours. A live preview shows it on a computer or phone. Then **Copy website code** or **Download index.html** and hand the finished site to the client.
2. **Price quote:** choose a package (KES 8,000 / 20,000 / 45,000) and extras. The app adds up the total and the 50% deposit, then sends the quote to the client on WhatsApp.
3. **How to earn:** steps for finding clients, delivering websites and putting them online for free.

Every client site can include a "Website by Jubilant Robots (0187 393 872)" footer link, so each website advertises your business.

On GitHub Pages the app opens at `https://hopejoy254-lang.github.io/jubilant-robotics-/studio/`.

## Install as a phone app

Both the website and the Website Studio can be **installed like real apps**, with their own robot icon, full screen and offline use. This works once the site is on GitHub Pages (it needs https).

- **Android (Chrome):** open the site and tap **📲 Get the app** / **Install app**, or use Chrome's menu (⋮) → **Install app**.
- **iPhone (Safari):** tap the install button for the steps: **Share ↑ → Add to Home Screen → Add**.
- **Computer (Chrome / Edge):** click the install icon in the address bar.

App files: `manifest.webmanifest` (app name, colours, icon), `sw.js` (offline support), `install.js` (install button), `icons/`. The Studio has its own copies in `studio/`.
After changing the website, raise the version in `sw.js` (e.g. `jubilant-robots-v2`) so installed apps fetch the new files.

## How bookings work

Parents fill in the form on the website and click **"Prepare my booking"**. A green **"Send booking on WhatsApp"** button then opens WhatsApp with their details already typed, ready to send to 0187 393 872.

To change the WhatsApp number, edit `WHATSAPP = "254187393872"` in `script.js` and the phone numbers in `index.html`. WhatsApp links need the international format: 254, then the number without the first 0.

## Publish on GitHub Pages

1. Put `index.html`, `style.css` and `script.js` in the **root** of the `main` branch.
2. On a free GitHub account, the repository must be **public**: **Settings → General → Danger Zone → Change visibility**.
3. Go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**, pick `main` and **/ (root)**, then click **Save**.
5. After 1–2 minutes, your site is live at `https://hopejoy254-lang.github.io/jubilant-robotics-/`.

## Run locally

Double-click `index.html`, or run `python3 -m http.server 8000` and open http://localhost:8000
