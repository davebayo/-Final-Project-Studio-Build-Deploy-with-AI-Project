# VibeTunes 🎵

VibeTunes is a modern, responsive, web-based music player built purely with HTML, CSS, and Vanilla JavaScript. It connects to the Deezer API to search for tracks, display album artwork, and play 30-second audio previews.

## 🚀 Features

- **Search Functionality:** Search for any artist, album, or track.
- **Main Player:** Displays high-res album art, track title, and artist name.
- **Audio Controls:** Play, pause, skip forward, and skip backward.
- **Interactive Progress Bar:** Tracks audio progress and allows seeking by clicking.
- **Top Tracks Menu:** A horizontally scrollable view of the top 5 search results.
- **Modern UI:** Dark theme with glowing neon accents (blue and pink) and smooth CSS transitions.

## 🛠️ Built With

- **HTML5:** Semantic structure.
- **CSS3:** Flexbox, Custom Properties (Variables), Gradients, and Animations.
- **JavaScript (ES6):** Async/Await, DOM manipulation, HTMLAudioElement API.
- **Deezer API:** Used via a CORS proxy for frontend data fetching.

## 💻 How to Run Locally

1. Clone this repository or download the files.
2. Open `index.html` in any modern web browser (Chrome, Firefox, Safari, Edge).
   - *Note: Because it uses vanilla HTML/JS, no `npm install` or local server is strictly required, though using a tool like VS Code Live Server is recommended for the best experience.*

## 🌐 Deployment (GitHub Pages)

This project is perfectly suited for free hosting on GitHub Pages.

1. Create a new repository on GitHub.
2. Upload `index.html`, `style.css`, `script.js`, and `README.md`.
3. Go to your repository **Settings** > **Pages**.
4. Under "Source", select the `main` branch and click **Save**.
5. Your app will be live at `https://[your-username].github.io/[repo-name]/` within a few minutes.

## 📝 API Note

Browsers strictly enforce CORS policies. To fetch data directly from the Deezer API without a backend server, this application routes its HTTP requests through a public CORS proxy (`corsproxy.io`).