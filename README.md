# Piyush Tiwari — Developer Portfolio

[![Live Site](https://img.shields.io/badge/Live%20Site-piyushcodes.vercel.app-f59e0b?style=flat-square)](https://piyushcodes.vercel.app/)
[![Tech Stack](https://img.shields.io/badge/Built%20With-HTML5%20%7C%20CSS3%20%7C%20Vanilla%20JS-0f172a?style=flat-square)](#tech-stack)
[![Deployment](https://img.shields.io/badge/Deployed%20On-Vercel-000000?style=flat-square&logo=vercel)](https://vercel.com/)

Personal developer portfolio of **Piyush Tiwari** — a Computer Science undergrad (ABES Engineering College, Class of 2028) and Full Stack Software Engineer focused on distributed backends, real-time web applications, and clean frontend architecture.

**Live URL:** [https://piyushcodes.vercel.app/](https://piyushcodes.vercel.app/)

---

## Design Philosophy & Key Features

- **Zero-Framework, Fast Load:** Built strictly with semantic HTML5, modern CSS3 (Grid, Flexbox, CSS Custom Properties), and lightweight Vanilla JavaScript—no heavy build step or bloated runtime.
- **Signature Minimalist Identity:** Preserves a deep slate (`#0f172a`) and warm amber (`#f59e0b`) palette paired with a fixed left social rail (LinkedIn & GitHub) and a translucent top navigation bar.
- **Accessible & Interactive UX:**
  - `IntersectionObserver`-powered scrollspy highlighting active sections in the navbar.
  - Responsive mobile navigation drawer with `aria-expanded` state and `Escape`-key dismissal.
  - One-click **Copy Email** button with clipboard fallback to `mailto:`.
  - Graceful `16:9` project preview containers with automatic fallback labels if an image fails to load.
- **Complete Project Archive:** Dedicated `projects.html` page separating flagship engineering builds from earlier web fundamentals.

---

## What's Inside the Portfolio

### Featured Projects

| Project | Focus | Stack | Links |
| :--- | :--- | :--- | :--- |
| **GitKarma** | Decoupled open-source developer percentile engine with Redis/BullMQ worker queues, SSE progress streaming, and dual-tier rate limiting. | Node.js, Redis, BullMQ, React, MongoDB, SSE | [Live Demo](http://gitkarma-score.vercel.app/) · [GitHub](https://github.com/Piyushtiwari919/GitKarma) |
| **SynapseSync** | Real-time social networking platform with Socket.io messaging, silent JWT refresh via Axios interceptors, and Redux Toolkit state sync. | React, Redux Toolkit, Node.js, MongoDB, Socket.io | [Live Demo](https://synapsesync.vercel.app/) · [GitHub](https://github.com/Piyushtiwari919/SynapseSync) |
| **SurTaal** | Realistic Indian harmonium & Sargam learning web app engineered with synthesized multi-reed acoustics in the browser. | React, TypeScript, Web Audio API | [Live Demo](https://surtaal-raag.vercel.app/) · [GitHub](https://github.com/Piyushtiwari919/SurTaal) |

### Earlier Projects Archive
- **EchoStream AI** — AI-native media discovery engine using Google Gemini API, Node.js proxy caching, and Redux Toolkit ([GitHub](https://github.com/Piyushtiwari919/EchoStream)).
- **Weather App** — Responsive global weather forecasting dashboard ([Live Demo](https://weather-web-app-theta-silk.vercel.app/) · [GitHub](https://github.com/Piyushtiwari919/weather-web-app)).
- Additional fundamentals in `projects.html`: **Personal Dashboard**, **Tic Tac Toe**, and **Bored Bot API**.

### Technical Writing
- **Medium:** [Scaling Background Jobs: Real-World Caching with Redis and BullMQ](https://medium.com/@piyushtiwari919921/scaling-background-jobs-real-world-caching-with-redis-and-bullmq-7ed68632d203)
- **LinkedIn:** [Streaming AI in Production: Why SSE vs. WebSockets is Your Biggest Infrastructure Decision](https://www.linkedin.com/pulse/streaming-ai-production-why-sse-vs-websockets-your-biggest-tiwari-hemlf/)

### Achievements, Open Source & Certifications
- **IIIT Delhi 24-Hour Hackathon:** 5th Place out of 160 teams for building **Diplo** ([Repo](https://github.com/HowSuyash/Diplo)).
- **AI HackMatrix (Chandigarh University):** 2nd Place (Runner-Up) for building **Smart Krishi Mitra**.
- **Open Source:** Contributor to **OpenSRE (Tracer-Cloud)** — engineered Python `unittest.mock` integration tests for PromQL pipelines and resolved CI/CD CodeQL & Ruff static analysis checks.
- **Certifications & DSA:** Amazon Web Services (AWS) Certified (Feb 2026); 700+ algorithmic problems solved across CodeChef (100-Day Diamond Badge) and LeetCode.

---

## Tech Stack

- **Markup & Styling:** HTML5, CSS3 (`style.css`)
- **Interactivity:** Vanilla JavaScript ES6+ (`main.js`)
- **Typography:** [Outfit](https://fonts.google.com/specimen/Outfit) & [Source Code Pro](https://fonts.google.com/specimen/Source+Code+Pro) via Google Fonts
- **Icons:** Font Awesome 6.7.2
- **Hosting & CI/CD:** Vercel (automatic deploys on push to `main`)

---

## Repository Structure

```text
Portfolio-Website/
├── Images/
│   ├── gitkarma.png               # Featured project preview
│   ├── synapsesync.png            # Featured project preview
│   ├── surtaal.png                # Featured project preview
│   ├── echostream-img.avif        # Earlier project preview
│   ├── weather-app-img.jpg        # Earlier project preview
│   ├── Personal-dashboard-img.png # Archive project preview
│   ├── tic-tac-img.jpg            # Archive project preview
│   ├── Bored-Bot-img.png          # Archive project preview
│   ├── portfolio-logo-img.png     # Home favicon
│   └── projects-icon.png          # Projects page favicon
├── index.html                     # Main portfolio page
├── projects.html                  # Complete projects archive page
├── style.css                      # Global styles, responsive grid & sidebar
├── main.js                        # Mobile drawer, scrollspy & copy-email logic
├── resume.pdf                     # Latest resume (opened via navbar & hero CTA)
└── README.md                      # Project documentation
```

---

## Running Locally

No build tools or package installations are required.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Piyushtiwari919/Portfolio-Website.git
   cd Portfolio-Website
   ```

2. **Start a local server:**
   - **VS Code:** Install the *Live Server* extension, right-click `index.html`, and select **Open with Live Server**.
   - **Or via Python:**
     ```bash
     python -m http.server 5500
     ```
   - Open `http://127.0.0.1:5500` in your browser (ensure browser zoom is at `100%` with `Ctrl + 0`).

---

## Deployment

This repository is connected directly to **Vercel**. Every push to the `main` branch triggers an automatic production deployment to [piyushcodes.vercel.app](https://piyushcodes.vercel.app/).

> **Note on Linux Case-Sensitivity:** Vercel serves files from a case-sensitive filesystem. Always keep image paths prefixed with capital `Images/` to match the folder name in this repository.

---

## Connect

- **Email:** [piyushtiwari919921@gmail.com](mailto:piyushtiwari919921@gmail.com)
- **LinkedIn:** [linkedin.com/in/piyush-tiwari919](https://www.linkedin.com/in/piyush-tiwari919/)
- **GitHub:** [github.com/Piyushtiwari919](https://github.com/Piyushtiwari919)

---

&copy; 2026 Piyush Tiwari.