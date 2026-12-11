<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0A0B0D,50:5a0f14,100:b3202a&height=200&section=header&text=Matatena&fontSize=64&fontColor=ffffff&fontAlignY=38&desc=A%202-player%20dice%20game%20inspired%20by%20Knucklebones&descAlignY=60&descSize=18" width="100%" alt="Matatena" />

<a href="https://matatena-eight.vercel.app"><img src="https://img.shields.io/badge/🎲_Play_online-b3202a?style=for-the-badge" alt="Play online" /></a>
<img src="https://img.shields.io/badge/HTML5-20232a?style=for-the-badge&logo=html5" alt="HTML5" />
<img src="https://img.shields.io/badge/CSS3-20232a?style=for-the-badge&logo=css3" alt="CSS3" />
<img src="https://img.shields.io/badge/JavaScript-20232a?style=for-the-badge&logo=javascript" alt="JavaScript" />
<img src="https://img.shields.io/badge/No_frameworks-20232a?style=for-the-badge" alt="No frameworks" />
<br/>
<a href="https://github.com/LoliMG/matatena/actions/workflows/test.yml"><img src="https://github.com/LoliMG/matatena/actions/workflows/test.yml/badge.svg" alt="Tests" /></a>

<br/><br/>

<a href="https://matatena-eight.vercel.app"><img src="https://loli-mariscal.vercel.app/assets/Matatena/matatena2.webp" width="90%" alt="Matatena gameplay" /></a>

</div>

A fast-paced, strategic 2-player dice game built with vanilla HTML, CSS, and JavaScript. Inspired by the Knucklebones mini-game from *Cult of the Lamb*, featuring dark fantasy aesthetics, pure CSS 3D dice tumbling animations, and column multiplier mechanics.

**▶️ Play it now: [matatena-eight.vercel.app](https://matatena-eight.vercel.app)**

---

## ✨ Highlights

- 🎲 **3D dice made with pure CSS:** the tumbling animation uses CSS 3D transforms, with no canvas and no libraries.
- 🧩 **Object-oriented game logic:** `Dice` and `Player` classes hold the state, and separate modules handle the rules and the game status.
- 📐 **Scoring engine:** column multipliers and the "destroy" mechanic are calculated in their own rules module, separate from the UI.
- 🎨 **Custom design system:** design tokens, CSS Nesting and grid layouts, all written by hand.
- 🚀 **Zero setup:** no build step and no dependencies. It runs by opening an HTML file.

---

## 🎮 Game Concept in a Nutshell

Each player controls a 3x3 grid board (Player 1 on top, Player 2 on the bottom).

- On your turn, roll your 3D die on your side panel.
- Choose one of your 3 board columns to place the rolled die.
- **Destroy opponent dice:** Placing a number wipes out all matching dice in your opponent's column directly across from yours!
- **Score multipliers:** Getting matching numbers in the same column boosts your score exponentially ($2\times$ for pairs, $3\times$ for triplets).
- The game ends as soon as any player fills all 9 slots on their board. The player with the highest total score wins!

---

## 🚀 How to Run It Locally

**You do not need to install Node.js, npm, or any build tools.**

1. Clone or download this repository to your computer.
2. Open the file [`pages/index/index.html`](pages/index/index.html) directly in any modern web browser (Google Chrome, Mozilla Firefox, Microsoft Edge, or Safari).
3. Click the **JUGAR** button on the home screen to start playing!

> 💡 **Tip:** You can also run it using a lightweight local web server like VS Code's *Live Server* extension or `npx serve` if you prefer local hosting.

---

## 🧪 Tests

The game rules are covered by unit tests written with [Vitest](https://vitest.dev/): column scoring and multipliers, total score, the "destroy" mechanic, game-over detection and dice rolls. They run automatically on every push with GitHub Actions.

To run them locally (requires Node.js, only for testing; the game itself still needs no setup):

```bash
npm install
npm test
```

---

## 🗂️ Project Structure

```
matatena/
├── pages/
│   ├── index/        # Home screen
│   └── game/         # Game board
├── js/
│   ├── main.js       # Entry point and DOM event controllers
│   ├── classes/
│   │   ├── dice.js   # Dice class
│   │   └── player.js # Player class (board, score)
│   └── utils/
│       ├── 3Ddice.js # CSS 3D dice animation
│       ├── rules.js  # Scoring, multipliers and destroy logic
│       └── status.js # Turn and game-over state
├── components/       # Reusable styles (dice, buttons)
├── resources/        # Backgrounds and images
├── tests/            # Unit tests (Vitest)
└── docs/             # Rules, architecture and development guides
```

---

## 📚 Project Documentation

Explore the detailed guides located in the [`docs/`](docs/) folder:

- 📜 **[RULES.md](docs/RULES.md)**: complete game rules, scoring formulas, column multipliers, and game-over conditions.
- 🏗️ **[ARCHITECTURE.md](docs/ARCHITECTURE.md)**: codebase structure, 3D CSS dice engine, state management, and component layout.
- 🛠️ **[DEVELOPMENT.md](docs/DEVELOPMENT.md)**: developer guide for running locally, customizing themes, or tweaking game parameters.

---

## 👩‍💻 Author

Made by **Loli Mariscal**, fullstack web developer.
[Portfolio](https://loli-mariscal.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/loli-mariscal-gonzalez-466416330) · [GitHub](https://github.com/LoliMG)

---

## 📄 License

Open-source project built for educational and recreational purposes. Inspired by *Cult of the Lamb* by Massive Monster & Devolver Digital. This is a fan-made project and is not affiliated with them.
