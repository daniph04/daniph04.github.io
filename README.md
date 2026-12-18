<a href="https://daniph04.github.io"><img src="https://raw.githubusercontent.com/daniph04/daniph04/main/assets/hero.svg" width="100%" alt="Daniel Peña Hartwig's portfolio. Click to chat with DANI."></a>

<p align="center">
  <a href="https://daniph04.github.io"><img src="https://raw.githubusercontent.com/daniph04/daniph04/main/assets/btn-dani.svg" height="36" alt="Chat with DANI"></a>
  <a href="https://daniph04.github.io/work/"><img src="https://raw.githubusercontent.com/daniph04/daniph04/main/assets/btn-work.svg" height="36" alt="Projects and experience"></a>
  <a href="https://daniph04.github.io/terminal/"><img src="https://raw.githubusercontent.com/daniph04/daniph04/main/assets/btn-terminal.svg" height="36" alt="Terminal"></a>
</p>

# Daniel Peña Hartwig · Portfolio

Three ways to explore my experience and projects:

- **[DANI](https://daniph04.github.io/)**: ask questions in English or Spanish. It uses a curated set of facts I wrote about myself, rather than an external language-model API.
- **[Projects and experience](https://daniph04.github.io/work/)**: browse the work directly, without using the chat.
- **[Terminal](https://daniph04.github.io/terminal/)**: the same information through a command-line-style interface. Type `help` to start.

Built with plain **HTML, CSS and JavaScript**, hosted on GitHub Pages. There is no build step or API key. Typed chat is handled in the browser; optional voice input is subject to the browser's speech-recognition service and permissions.

## Run locally

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000/`. The chat's facts and response rules live in `assets/dani-engine.js`; the work and terminal views have their own HTML entry points.

Created by Daniel Peña Hartwig with AI-assisted development and review.
