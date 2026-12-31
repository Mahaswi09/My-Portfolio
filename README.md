# Mahaswi Kuttuboyina — Portfolio

A personal portfolio website that shows who I am, what I have built, and what I am learning.

🌐 **Live site (Netlify):** https://mahaswi-portfolio-2026.netlify.app
🌐 **Live site (GitHub Pages):** https://mahaswi09.github.io/My-Portfolio/
📄 **Resume:** https://mahaswi09.github.io/My-Portfolio/resume.pdf

---

## About me

I am a first-year B.Tech student at **Newton School of Technology (S-VYASA), Bengaluru**, studying Computer Science and Engineering with a specialisation in **Artificial Intelligence and Machine Learning** (expected graduation: 2030).

I learn by building. My projects so far cover web development, command-line and systems work, video processing, databases and Python.

## What is on the site?

The portfolio is a single page with five sections you can jump to from the menu:

| Section | What you will find |
|---|---|
| **About** | A short introduction and my education |
| **Projects** | Project cards. Click one to open a window with full details and links. |
| **Skills** | Languages, tools and technologies I use |
| **Education** | My degree and expected graduation year |
| **Achievements** | Competitions, activities and certificates, with PDF links |

There is also a **Contact** section with email, LinkedIn, GitHub and Codeforces links.

## Visual effects

| Effect | How it works |
|---|---|
| **3D crystal in the top section** | Drawn with Three.js (WebGL). A scene with lights, a camera and 3D shapes is redrawn many times a second. |
| **Floating light-purple dots in the background** | Small dots drawn on a canvas, moving slowly and reacting to the mouse |
| **Glow that follows the mouse on cards** | JavaScript reads the mouse position over a card and passes it to CSS, which draws a soft radial gradient at that spot |
| **Gentle 3D tilt on cards** | The card is rotated by a few degrees depending on where the mouse is, using CSS transforms |
| **Items fading in as you scroll** | An `IntersectionObserver` notices when a section enters the screen and reveals it |
| **Project pop-up** | Clicking a card copies its details into a pop-up window. Press Escape or click outside to close it. |
| **Motion switch** | The **Motion** button in the top bar turns animations on or off. The site also respects the device's "reduce motion" setting, and shows a still image if WebGL is not available. |

## Projects shown on the site

| Project | What it is | Links |
|---|---|---|
| **LLM Playground & Prompt Analysis Workbench** | A browser tool with no backend of its own. It sends prompts straight to the Groq API and streams the answers live using Server-Sent Events. It also labels prompt styles (few-shot, chain-of-thought, role, format rules) and shows time-to-first-token and token usage. | [Live demo](https://mahaswi09.github.io/LLM-groq-playground/) · [Code](https://github.com/Mahaswi09/LLM-groq-playground) |
| **Multimedia Processing & Transcoding Lab (FFmpeg)** | Command-line practice with FFmpeg: video to GIF, trimming clips, a better GIF colour palette, resizing images, changing formats and extracting still frames. | [Code](https://github.com/Mahaswi09/worksheet13a) |
| **The Digital Detective — Systems & CLI Investigation** | A nine-mission learning repository with a Python command-line tool that converts decimal numbers to binary and hexadecimal, plus exercises in shell commands, file permissions, networking and Git. | [Code](https://github.com/Mahaswi09/digital-detective-8484) |
| **Python Log File — Worksheet12a** | A Python script that reads a mixed log file line by line and sorts the entries into separate files for errors and information messages. | [Code](https://github.com/Mahaswi09/Worksheet12a) |
| **Exercism SQLite Track — Fork-and-Pull-Request Workflow** | Five tasks on a class fork of the Exercism SQLite track, each on its own Git branch with its own pull request: explaining a file, verifying an example, documenting an edge case, and two small documentation fixes. | [Code](https://github.com/Mahaswi09/exercism-sqlite) |

## Built with

- **HTML** for the structure of the page
- **CSS** for the layout, colours, glow and animations
- **JavaScript** for the interactive parts: the project pop-up, motion switch, card glow and tilt, and scroll effects
- **[Three.js](https://threejs.org/)** (loaded from a CDN) for the 3D crystal
- **Google Fonts** for the text styles
- **Netlify** and **GitHub Pages** for hosting

It is a **static front-end site**. It has no server or database, so there is no backend to set up.

## Project files

| File | What it does |
|---|---|
| `index.html` | The page content and structure |
| `style.css` | All the styling, colours, effects and animations |
| `script.js` | The behaviour: menu, motion switch, glow, tilt, scroll effects, project pop-up, 3D scene and background dots |
| `resume.pdf` | My resume |
| `certificates/` | PDF certificates linked from the Achievements section |

## Run it on your own computer

1. Download the project:
   ```bash
   git clone https://github.com/Mahaswi09/My-Portfolio.git
   cd My-Portfolio
   ```
2. Open `index.html` in your browser.

   Or start a small local server and open the address it prints:
   ```bash
   python3 -m http.server 8000
   ```
   Then visit http://localhost:8000

An internet connection is needed for Three.js and the fonts, because they load from the web.

## Put it online

The site is published in two places:

- **GitHub Pages:** the files in this repository are published at https://mahaswi09.github.io/My-Portfolio/. After you push a change to `main`, the site updates in a minute or two.
- **Netlify:** open the site on Netlify, go to **Deploys**, and drag the project folder into the upload box. The address stays the same.

## Updating the content

- **Resume:** replace `resume.pdf` and publish again.
- **Certificates:** put the PDF in the `certificates` folder and link it in the Achievements section.
- **New project:** copy an existing project card in `index.html` and change the title, description, tags and links.

## Contact

- 📧 [mahaswi09@gmail.com](mailto:mahaswi09@gmail.com)
- 💼 [LinkedIn](https://www.linkedin.com/in/mahaswi)
- 💻 [GitHub](https://github.com/Mahaswi09)
- 🏆 [Codeforces](https://codeforces.com/profile/mahaswi09)

---

*Designed and built by Mahaswi Kuttuboyina, Bengaluru.*
