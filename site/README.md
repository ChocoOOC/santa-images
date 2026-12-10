# North Pole Industries — Employee Portal

Companion website for the OOC story **Santa's Part-Time Employee** (18+).

Static site — plain HTML, CSS and JavaScript, no build step. It loads the existing artwork from this repository
(`../characters/*_01.webp`, `../backgrounds/bg_NN.webp`, `../banner/cover.webp`) and falls back to raw GitHub URLs.

- `index.html` — page shell, navigation, age gate, narrator, modal
- `css/style.css` — all styles (forest green / crimson / gold / snow palette)
- `js/data.js` — all content: staff, locations, lore, magic, handbook, calendar, incidents, quiz, narrator lines, and `CONFIG.STORY_URL`
- `js/app.js` — hash router and page renderers
- `js/features.js` — countdown, wage calculator, quiz, Secret Santa, ID card
- `js/fx.js` — snowfall, particles, explosion and star effects
- `js/audio.js` — optional generated music (public-domain carols, Web Audio — no audio files)
- `js/prefs.js` — saved preferences (localStorage)
- `assets/map.webp` — illustrated town map (NovelAI)

To connect the Start Story buttons, set `NPI.CONFIG.STORY_URL` in `js/data.js`.
Character lore follows the NovelAI brief v1.3; entries can be revised once the Keyword Book is supplied.
