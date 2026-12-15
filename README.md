<div align="center">

<img src="assets/banner.svg" alt="Sangeet - Spotify-style music streaming web app" width="100%"/>

<a href="https://github.com/MALIK25252007/sangeet">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=22&pause=1000&color=1ED760&center=true&vCenter=true&width=760&lines=Stream+music+anywhere+%F0%9F%8E%A7;Shuffle+%C2%B7+Playlists+%C2%B7+Liked+Songs+%F0%9F%94%80;Google+login+%2B+Admin+panel+%F0%9F%94%90;Download+songs+and+listen+offline+%F0%9F%93%B4;Install+it+like+a+real+app+on+your+phone+%F0%9F%93%B1" alt="Typing animation"/>
</a>

<br/><br/>

<a href="https://sangeet-mu.vercel.app/"><img src="https://img.shields.io/badge/%E2%96%B6%20LIVE%20DEMO-1ED760?style=for-the-badge&logo=spotify&logoColor=black" alt="Live demo"/></a>
<img src="https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase"/>
<img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel"/>
<img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript"/>
<img src="https://img.shields.io/badge/PWA-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white" alt="PWA"/>
<img src="https://img.shields.io/badge/License-MIT-2D8CFF?style=for-the-badge" alt="MIT License"/>
<img src="https://img.shields.io/github/stars/MALIK25252007/sangeet?style=for-the-badge&color=ffb347" alt="Stars"/>

</div>

<img src="assets/divider.svg" width="100%" alt=""/>

## ✨ What is Sangeet?

**Sangeet** (संगीत, *"music"*) is a full-stack, **Spotify-inspired music streaming web app**. It started as a static page that played numbered files from a folder. Now it has a **real backend**: songs have names, artists and covers, users log in with Google, an admin manages the catalogue, and everything works on a phone like an installed app, even without internet.

> 🎯 Built as a learning project to understand backends, authentication, databases, PWAs and deployment, from first line to live site.

<img src="assets/divider.svg" width="100%" alt=""/>

## 🚀 Features

| | Feature | Details |
|---|---|---|
| 🎧 | **Spotify-style UI** | Library on the left, home in the middle, "Now Playing" panel on the right, plus a full player bar. Navy and purple gradients, glow effects and gold-bordered cards |
| 🔀 | **Shuffle · Repeat · Auto-next** | Shuffle any playlist or your Liked Songs, repeat off / all / one, and the next song plays automatically |
| ❤️ | **Liked Songs** | Saved to your account, so they follow you to every device |
| 📚 | **Playlists** | Admin-curated playlists with cover art picked from their songs |
| 🔍 | **Smart search** | Searches your library plus Audius and Jamendo (full songs) and iTunes (30-second previews) |
| 🔐 | **Google login** | One-tap sign-in with Google, powered by Supabase Auth |
| 🛠️ | **Admin panel** | Admin accounts can upload songs, add covers, create playlists and delete songs |
| 🎤 | **Song requests** | Users request a song (name, artist, optional movie), which is saved to the database and opens WhatsApp with the message ready |
| 📴 | **Offline mode** | Tap ⬇ to save songs to your device. The app and your library open with no internet |
| 📱 | **Installable PWA** | Install on Android or iPhone from the browser, and it runs full-screen like a native app |
| 📲 | **Mobile-first layout** | Bottom navigation, a compact mini-player and a full-screen Now Playing view on phones |
| 🛡️ | **Row Level Security** | The database itself blocks normal users from changing songs or reading other people's likes |

<img src="assets/divider.svg" width="100%" alt=""/>

## 📸 Screenshots

<div align="center">

| Desktop | Mobile |
|:---:|:---:|
| <img src="Screenshot 2026-12-15 221005.png" width="560" alt="Desktop view"/> | <img src="Screenshot 2026-12-15 221058.png" width="220" alt="Mobile view"/> |

</div>

> 💡 Add your own screenshots to `assets/screenshots/` (`desktop.png`, `mobile.png`) and they will appear here.

<img src="assets/divider.svg" width="100%" alt=""/>

## 🧱 Tech stack

<div align="center">

<img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white"/>
<img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white"/>
<img src="https://img.shields.io/badge/Vanilla%20JS-F7DF1E?style=flat-square&logo=javascript&logoColor=black"/>
<img src="https://img.shields.io/badge/Supabase%20Auth-3ECF8E?style=flat-square&logo=supabase&logoColor=white"/>
<img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white"/>
<img src="https://img.shields.io/badge/Supabase%20Storage-3ECF8E?style=flat-square&logo=supabase&logoColor=white"/>
<img src="https://img.shields.io/badge/Service%20Worker-5A0FC8?style=flat-square&logo=pwa&logoColor=white"/>
<img src="https://img.shields.io/badge/Google%20OAuth-4285F4?style=flat-square&logo=google&logoColor=white"/>
<img src="https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white"/>

</div>

No framework, no build step, no server to maintain. It's one `index.html`, a service worker and Supabase.

## 🗺️ How it works

```mermaid
flowchart LR
  U["📱 User"] -->|opens| V["▲ Vercel<br/>static site"]
  V -->|supabase-js| S[("🟢 Supabase")]
  S --> A["🔐 Auth<br/>Google login"]
  S --> D[("🗄️ Postgres<br/>+ Row Level Security")]
  S --> F["📦 Storage<br/>music bucket"]
  V -->|search| X["🌐 Audius · Jamendo · iTunes"]
  V -->|wa.me link| W["💬 WhatsApp<br/>song requests"]
  V -.->|Service Worker| C[("📴 Offline cache")]
```

<img src="assets/divider.svg" width="100%" alt=""/>

## ⚡ Quick start

<details>
<summary><b>1️⃣ Clone and open the project</b></summary>

```bash
git clone https://github.com/MALIK25252007/sangeet.git
cd sangeet
```
</details>

<details>
<summary><b>2️⃣ Create the Supabase backend</b></summary>

1. Create a free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor**, paste the contents of `schema.sql`, change `YOUR_GMAIL@gmail.com` on the last line to your own Gmail (this makes you the admin), and click **Run**.
3. Open **Authentication → Providers → Google**, add your Google OAuth Client ID and Secret, and switch it on.
4. Open **Authentication → URL Configuration** and add your site URL and `http://localhost:3000` to the redirect list.
</details>

<details>
<summary><b>3️⃣ Add your keys</b></summary>

Edit `config.js`:

```js
const CFG = {
  url: 'https://YOUR-PROJECT.supabase.co',
  key: 'sb_publishable_xxxxxxxx',   // publishable key, safe for the browser
  wa:  'COUNTRYCODE_PHONENUMBER',   // WhatsApp number for song requests
  jamendo: ''                        // optional Jamendo client ID
};
```

> ⚠️ Never put your `sb_secret_...` key in this project.
</details>

<details>
<summary><b>4️⃣ Run it</b></summary>

```bash
npx serve -l 3000
```

Open <http://localhost:3000>. Google login does not work if you double-click `index.html`.
</details>

<details>
<summary><b>5️⃣ Deploy for free</b></summary>

1. Push the folder to GitHub.
2. Import the repo in [Vercel](https://vercel.com) (Framework: **Other**, no build command).
3. Add your Vercel URL to the Supabase redirect list.
4. In Google Cloud, add the `privacy.html` and `terms.html` links on the Branding page and publish the app.
</details>

## 📂 Project structure

```text
sangeet/
├── index.html      # the whole app: UI, player, search, admin tools
├── config.js       # your Supabase URL, publishable key, WhatsApp number
├── schema.sql      # database tables, security rules, storage bucket, demo songs
├── sw.js           # service worker: offline caching
├── manifest.json   # PWA install settings
├── icon-192.png    # app icons
├── icon-512.png
├── privacy.html    # required for Google login publishing
├── terms.html
└── assets/         # README images
```

## 🔑 Roles

| Role | Can do |
|---|---|
| 👤 **Guest** | Browse, play, search, request songs, save songs offline |
| 🙋 **Logged-in user** | Everything above, plus like songs across devices |
| 🛠️ **Admin** | Everything above, plus upload songs, create playlists, add or remove songs |

Admins are rows in the `admins` table, and the database enforces this with Row Level Security.

## 🧭 Roadmap

- [x] Real backend with Supabase
- [x] Google login and admin role
- [x] Shuffle, repeat and auto-next
- [x] Song requests via WhatsApp
- [x] Offline downloads and PWA install
- [x] Mobile layout
- [ ] User-created playlists
- [ ] Lyrics view
- [ ] Artist and album pages
- [ ] Admin dashboard for song requests
- [ ] Dark / light theme switch

## ⚖️ Disclaimer

Sangeet is an independent educational project and is **not affiliated with or endorsed by Spotify**. Only upload and stream music you own or have permission to use, such as your own songs or Creative Commons tracks. Third-party search results come from Audius, Jamendo and the iTunes Search API and belong to their respective owners.

## 🤝 Contributing

Ideas and pull requests are welcome. Fork the repo, create a branch, make your change and open a PR.

## 📜 License

Released under the [MIT License](LICENSE).

<img src="assets/divider.svg" width="100%" alt=""/>

<div align="center">

**Made with 💚, ☕ and a lot of music by [Tarun Malik](https://github.com/MALIK25252007)**

⭐ If you like Sangeet, give it a star. It really helps! ⭐

</div>
