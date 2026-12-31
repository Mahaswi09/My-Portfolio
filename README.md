# Mahaswi Kuttuboyina — Portfolio

A personal portfolio website that shows who I am, what I have built, and what I am learning.

🌐 **Live site:** https://mahaswi-portfolio-2026.netlify.app
📄 **Resume:** https://mahaswi-portfolio-2026.netlify.app/resume.pdf

---

## About me

I am a first-year B.Tech student at **Newton School of Technology (S-VYASA), Bengaluru**, studying Computer Science and Engineering with a specialisation in **Artificial Intelligence and Machine Learning** (expected graduation: 2030).

I learn by building. My projects so far cover web development, command-line and systems work, video processing, databases and Python.

## What is on the site?

The portfolio is a single page with five sections you can jump to from the menu:

| Section | What you will find |
|---|---|
| **About** | A short introduction and my education |
| **Projects** | Project cards. Click one to see full details, workflow and links. |
| **Skills** | Languages, tools and technologies I use |
| **Education** | My degree and expected graduation year |
| **Achievements** | Competitions, activities and certificates, with PDF links |

There is also a **Contact** section with email, LinkedIn, GitHub and Codeforces links, and a **Motion** switch in the top bar that turns the page animations on or off.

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
- **CSS** for the layout, colours and animations
- **JavaScript** for the interactive parts, such as the project cards and the motion switch
- **Netlify** for hosting

It is a **static front-end site**. It has no server or database, so there is no backend to set up.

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

## Put it online

The site is hosted on Netlify. To publish a new version, open the site on Netlify, go to **Deploys**, and drag the project folder into the upload box. The address stays the same.

## Updating the content

- **Resume:** replace `resume.pdf` and deploy again.
- **Certificates:** put the PDF in the `certificates` folder and add a link in the Achievements section.
- **New project:** copy an existing project card in the HTML and change the title, description, tags and links.

## Contact

- 📧 [mahaswi09@gmail.com](mailto:mahaswi09@gmail.com)
- 💼 [LinkedIn](https://www.linkedin.com/in/mahaswi)
- 💻 [GitHub](https://github.com/Mahaswi09)
- 🏆 [Codeforces](https://codeforces.com/profile/mahaswi09)

---

*Designed and built by Mahaswi Kuttuboyina, Bengaluru.*
