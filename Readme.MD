# AuthFlow — Professional Login Authentication System

A beautiful, fully-featured login/register authentication system built with
vanilla HTML, CSS, and JavaScript. No frameworks, no dependencies, no server required.

---

## File Structure

```
auth-system/
├── index.html       ← Main HTML structure
├── style.css        ← All styling, animations, themes
├── auth.js          ← Login, register, logout logic + toast notifications
├── particles.js     ← Canvas background particle animation
└── README.md        ← This file
```

---

## How to Run

### Option A — Open Directly (Easiest)
1. Download all files into one folder (e.g. `auth-system/`)
2. Double-click `index.html` to open in your browser
3. That's it! No server needed.

### Option B — VS Code Live Server (Recommended)
1. Install the **Live Server** extension in VS Code
2. Open the `auth-system/` folder in VS Code
3. Right-click `index.html` → **"Open with Live Server"**
4. The app runs at `http://127.0.0.1:5500`

### Option C — Python Simple Server
```bash
cd auth-system
python -m http.server 8080
# Open: http://localhost:8080
```

---

## Features

| Feature              | Details                                                   |
|----------------------|-----------------------------------------------------------|
| 🔐 Register          | First/last name, email, password with strength meter      |
| 🔑 Login             | Email + password, remember me, forgot password            |
| 🚪 Logout            | Animated logout with session clearing                     |
| 🔔 Toast Alerts      | Top-right animated toasts for all actions                 |
| 💪 Password Strength | Real-time bar showing Weak/Fair/Good/Strong               |
| 👁️ Password Toggle   | Show/hide password toggle                                 |
| 🌐 Social Login      | Google + GitHub demo buttons                              |
| 🎨 Dashboard         | Stats cards, activity log, user avatar, session info      |
| ✨ Particles          | Animated canvas background with floating particles        |
| 📱 Responsive        | Works on mobile, tablet, and desktop                      |
| 💾 Persistence       | Users stored in localStorage, session in sessionStorage   |
| ⌨️ Keyboard          | Press Enter to submit any active form                     |

---

##  Testing

1. **Register** a new account with any email/password
2. **Logout** — you'll see a toast notification
3. **Login** using the same credentials
4. Try **wrong password** to see error handling
5. Try **social login** buttons (Google / GitHub demo)

> User data is stored in your browser's localStorage. Clear browser data to reset.

---

##  Customization

- **Colors**: Edit CSS variables at the top of `style.css` (`:root { ... }`)
- **Brand name**: Change "AuthFlow" in `index.html`
- **Toast duration**: Change `duration = 4000` in `auth.js` Toast.show()
- **Fake delay**: Change `fakeDelay(1300)` to simulate faster/slower networks
- **Particle count**: Edit the `count` formula in `particles.js`

---

## Tech Stack

- **HTML5** — Semantic structure
- **CSS3** — Custom properties, animations, Grid/Flexbox
- **Vanilla JS** — No libraries, no frameworks
- **Canvas API** — Particle background
- **localStorage** — User persistence
- **Google Fonts** — Syne + DM Sans

---

Built with ❤️ — AuthFlow Professional Login System