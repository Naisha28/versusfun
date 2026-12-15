# VersusFun 🎮

**Good friends. Bad losers.**

VersusFun is a browser-based party game collection for playing with friends on one shared screen or online in a room with an invite code. The games run as static HTML, CSS, and JavaScript; online rooms use PeerJS for peer-to-peer connections.

## Games

- **Trivia** – answer questions faster than your friends (500+ question bank)
- **Rock, Paper, Scissors** – simultaneous secret picks over five rounds
- **Secret Word** – use a clue to guess letters and complete five words (280+ words with clues)
- **Reaction Rush** – wait for green and tap before your rivals
- **Memory Match** – remember card positions and collect pairs
- **Target Shoot** – tap targets and bonus stars; avoid bombs
- **Whack-a-Mole** – hit moles and the golden dragon; avoid bees
- **Math Blitz** – race through addition, subtraction, and multiplication
- **Tic-Tac-Toe** – play a three-round match on a 3×3 grid

## Features

- Local multiplayer (pass the screen) and online rooms via a shareable code or invite link
- Add bot friends to fill the lobby
- Scoreboard, results screen with confetti, and one-tap rematch / switch game
- Individual game guides document controls, scoring, timing, and mode differences
- Custom 404 page
- Static, crawlable homepage content and a guide page for every game (rules, scoring, examples, tips, FAQ, troubleshooting)

## Content

| Bank | Size | Where it lives |
| --- | --- | --- |
| Trivia questions | 529 | `QUIZ` array in [index.html](index.html) |
| Secret Word words + clues | 286 | `WORDS` array in [index.html](index.html) |

Topics covered by the quiz: science, geography, sport, art and literature, language, maths, technology, nature and food, with a strong India-focused set.

### Adding questions or words

Each entry is one line in the array:

```js
// QUIZ: [question, [four options], index of the correct option]
['What is the capital of Canada?',['Ottawa','Toronto','Vancouver','Montreal'],0]

// WORDS: [lowercase word with letters only, short clue]
['rickshaw','Three-wheeler taxi']
```

Keep questions unique and answers factual. Escape apostrophes as `\'`. Each room remembers what it has already asked, so no repeats until a bank is exhausted. If you grow a bank noticeably, update the "more than N" counts in `index.html`, `about.html`, `trivia/index.html` and `secret-word/index.html`.

## Tech

- Vanilla HTML/CSS/JavaScript in a single file ([index.html](index.html)); the guide pages are static HTML
- [PeerJS](https://peerjs.com/) (peer-to-peer WebRTC) for online rooms
- Google Fonts: Space Grotesk and JetBrains Mono

## Getting started

Clone the repo and serve the folder with any static server:

```bash
python3 -m http.server 5179
```

Then open <http://localhost:5179>.

Online mode needs internet access (PeerJS CDN and signaling server).

## Project structure

```
.
├── index.html                  # Game app, styles, and static homepage content
├── trivia/                     # Static game guide and play link
├── rock-paper-scissors/
├── secret-word/
├── reaction-rush/
├── memory-match/
├── target-shoot/
├── whack-a-mole/
├── math-blitz/
├── tic-tac-toe/
├── about.html                  # About VersusFun
├── assets/screens/             # Gameplay screenshots used on the guide pages
├── privacy.html                # Privacy disclosures
├── terms.html                  # Terms of use
├── contact.html                # Support contact and troubleshooting
├── sitemap.xml
├── robots.txt
├── ads.txt
├── 404.html                    # Custom "not found" page
└── README.md
```

## Deployment

Because it is fully static, it can be hosted on GitHub Pages, Netlify, Vercel, or any static host. The `404.html` is picked up automatically by GitHub Pages.

## License

Copyright © 2026 Kotti Naisha Varshini and Sampath Reddy Enugala. All rights reserved.

The code, game guides, trivia questions, word clues, text and images in this repository may not be copied, reproduced, modified or redistributed without prior written permission from the authors. No open-source licence is granted.

## Branding note

The public brand is **VersusFun** (versusfun.in). "Rivalry" was an earlier working name; it survives only in internal identifiers (the `rivalry-*` localStorage keys and PeerJS room prefix) that are kept so existing leaderboards and invite links keep working.
