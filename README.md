# Tavish Hussain — Salesforce Developer Portfolio

A dark-first, editorial personal developer portfolio built with pure **HTML5**, **CSS3**, and **Vanilla JavaScript (ES6+)**, enhanced with **GSAP + ScrollTrigger**, **Lenis**, **Lucide Icons**, and **Google Fonts**.

## Project Structure

```
Portfolio/
├── index.html
├── css/
│   ├── style.css
│   ├── animations.css
│   └── responsive.css
├── js/
│   ├── main.js
│   ├── animations.js
│   └── interactions.js
├── assets/
│   ├── icons/
│   │   └── favicon.svg
│   ├── images/
│   └── fonts/
└── README.md
```

## Configuration

Update your personal contact details in one place inside `js/main.js`:

```js
const PORTFOLIO_CONFIG = {
  email: 'tavish.hussain@example.com',
  linkedinUrl: 'https://www.linkedin.com/in/your-profile',
  githubUrl: 'https://github.com/your-username',
};
```

## Running Locally

Because the site uses standard static files, you can run it with any local HTTP server:

### Option 1: VS Code Live Server
Open `index.html` and click **Go Live** in VS Code.

### Option 2: Python HTTP Server
```bash
python -m http.server 8080
```
Then open `http://localhost:8080` in your browser.

### Option 3: Node.js (`npx serve`)
```bash
npx serve .
```

