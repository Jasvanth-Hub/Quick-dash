# ⚡ QuickDash

**QuickDash** is a multi-utility React dashboard featuring a collection of interactive mini-apps built with **React** and **React-Bootstrap**. Designed with a sleek dark-mode-first UI, it brings everyday tools—from task management to API data fetching—together in one responsive interface.

---

## ✨ Features

* **✅ Todo App:** Task tracker with status filtering (`All`, `Pending`, `In Progress`, `Completed`), inline status updates, and `localStorage` persistence.
* **🔢 Counter App:** Increment and decrement values with real-time status feedback (positive, negative, or zero) and an instant Light/Dark theme switcher.
* **🃏 Cards Manager:** Full CRUD (Create, Read, Update, Delete) card gallery with live title search, modal forms, custom image URLs, and automatic `localStorage` persistence.
* **👥 Users Directory:** Fetches and displays live user records (First Name, Last Name, Email) from the [FakerAPI](https://fakerapi.it) using `axios`, complete with a loading spinner state.
* **💖 Theme Switcher:** Interactive mood and theme toggle featuring an animated, glowing heartbeat (`♡` / `♥`) with smooth color transitions.

---

## 🛠️ Tech Stack

* **Frontend:** React (Create React App)
* **UI & Styling:** React-Bootstrap, Bootstrap 5, Custom CSS
* **HTTP Client:** Axios
* **Routing & Utilities:** React Router DOM, UUID
* **Storage:** Browser `localStorage` (for Cards and Todo data)

---

## 🚀 Getting Started (Run Locally)

Follow these steps to set up and run **QuickDash** on your local machine:

### 1. Prerequisites
Make sure you have **Node.js** (v16 or higher) and **npm** installed on your system:
```bash
node -v
npm -v
```

### 2. Clone the Repository
```bash
git clone https://github.com/Jasvanth-Hub/Quick-dash.git
cd quickdash
```


### 3. Install Dependencies
Install all required packages (`react-bootstrap`, `bootstrap`, `axios`, `uuid`, `react-router-dom`, etc.):
```bash
npm install
```

### 4. Start the Development Server
```bash
npm start
```
The app will automatically open in your browser at **`http://localhost:3000/`**. The page reloads automatically whenever you make edits to the source files.

---

## 📁 Project Structure

```text
quickdash/
├── public/
│   ├── favicon.png              # Custom QuickDash browser tab icon
│   ├── index.html               # Main HTML template
│   └── manifest.json            # Web app manifest configuration
├── src/
│   ├── components/
│   │   ├── cards/
│   │   │   └── Cards.jsx        # CRUD card gallery with search & localStorage
│   │   ├── users/
│   │   │   └── Users.jsx        # FakerAPI user directory table
│   │   ├── About.jsx            # About page
│   │   ├── Contact.jsx          # Contact page
│   │   ├── Counter.jsx          # Counter mini-app with theme toggle
│   │   ├── Example.jsx          # Example component
│   │   ├── Home.jsx             # Home dashboard page
│   │   ├── Navbar.jsx           # Top navigation bar
│   │   ├── Todo.jsx             # Status-filtered task manager
│   │   └── ToggleTheme.jsx      # Animated heart theme switcher
│   ├── App.css                  # Component-level styles
│   ├── App.js                   # Main layout and routing
│   ├── App.test.js              # App unit tests
│   ├── index.css                # Global styles
│   ├── index.js                 # App entry point
│   ├── reportWebVitals.js       # Web performance metrics
│   └── setupTests.js            # Jest test configuration
├── .gitignore                   # Git ignored files
└── package.json                 # Project dependencies and scripts
```


---

## 📦 Build for Production

To create an optimized production build inside the `build/` folder:
```bash
npm run build
```

