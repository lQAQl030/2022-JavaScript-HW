# For the King — 2D Platformer in Vanilla JavaScript

![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow)
![HTML5 Canvas](https://img.shields.io/badge/HTML5-Canvas-orange)
![GSAP](https://img.shields.io/badge/Animation-GSAP-green)

A browser-based 2D action platformer built from scratch on the HTML5 `<canvas>` with plain JavaScript — no game engine. The player fights enemies, travels between levels through doors, and competes for a high score.

Final project for a JavaScript programming course (Fall 2022).

<!-- TODO: add a gameplay GIF or screenshot here, e.g. ![Gameplay](img/demo.gif) -->

<!-- TODO: enable GitHub Pages and add the link: **▶ Play it in your browser:** https://rickychou030.github.io/2022_JavaScript_Final/ -->

---

## Features

- **Custom game loop and rendering** on `<canvas>` with sprite-sheet animation
- **Object-oriented game entities** — `Sprite`, `Player`, `Enemy` and `CollisionBlock` classes
- **Tile-based collision detection** generated from per-level collision data
- **Multiple levels** connected by doors
- **Melee combat** against enemies
- **Full game UI** — main menu (Start / Controls / Exit), multi-page how-to-play screen, Home button, current score and high score

## Controls

| Key | Action |
| --- | --- |
| `A` / `D` | Move left / right |
| `W` | Jump / enter a door |
| `J` | Attack |

---

## Getting Started

No build step is required.

```bash
git clone https://github.com/RickyChou030/2022_JavaScript_Final.git
cd 2022_JavaScript_Final
python -m http.server 8000
```

Then open `http://localhost:8000/index.html` in your browser (opening the HTML file directly also works).

---

## Project Structure

```
2022_JavaScript_Final/
├── index.html              # Page layout: canvas, menu, how-to-play and scoreboard UI
├── bg.css                  # Styles
├── img/                    # Sprites, backgrounds and icons
└── js/
    ├── index.js            # Entry point
    ├── utils.js            # Helper functions
    ├── eventListener.js    # Keyboard input handling
    ├── classes/
    │   ├── Sprite.js           # Base sprite with animation support
    │   ├── Player.js           # Player character
    │   ├── Enemy.js            # Enemy character
    │   └── CollisionBlock.js   # Collision tile
    └── data/
        ├── levels.js           # Level definitions
        ├── collisions.js       # Collision maps for each level
        ├── animations.js       # Sprite animation definitions
        └── description.js      # How-to-play text
```

## Tech Stack

- **Language:** JavaScript (ES6 classes), HTML5, CSS3
- **Rendering:** HTML5 Canvas 2D API
- **Libraries:** [GSAP](https://gsap.com/) (animation), jQuery
- **Font:** Open Sans (Google Fonts)

A written report and presentation slides (in Chinese) are included in the repository.

---

## Author

**Ricky Chou** · [@RickyChou030](https://github.com/RickyChou030)
