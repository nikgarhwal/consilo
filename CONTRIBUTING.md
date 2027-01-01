# Changing Consilo
`consilo.html` is made from the files below. Change those, never `consilo.html` itself, then run `node build.mjs`.

## How it is put together
| Where | What |
|---|---|
| `app/menu.js` | The left menu. Each section is one entry in `MENU` |
| `app/library.js` | The effects library, the settings of one effect, ready-made sets (`MSETS`), the list of effects in use and the bar over the chosen thing |
| `app/hover.js` | What happens when someone points at or presses a button, panel or picture. Looks are in `lib/design.css` (`data-hv`), words for the prompt in `HVW` |
| `app/live.js`, `app/live-more.js` | Plays each effect on the big screen. One entry in `LIVE` per effect |
| `app/state.js`, `app/main.js` | What was chosen, undo, drawing, scrolling to the change |
| `app/prompt.js` | Turns the choices into the prompt |
| `lib/effects/*.js` | Each effect: name, plain explanation, sliders, small preview, prompt text |
| `lib/fx-kit.js` | Shared tools for the newer effects: `fxTitle`, `fxPic`, `fxGal`, `fxBt`, `fxCards`, `fxPage`, `fxBack`, `fxShade`, `fxStage`, `fxMark` |
| `lib/variations.js` | Versions of the older effects |
| `lib/styles-*.js`, `lib/looks.js` | Styles and colour sets. New styles go at the end of `styles-3.js` |
| `lib/draw.js` | Draws the design, and the look of each single button, panel, picture and icon |
| `data/` | Pictures, small style pictures, fonts and icons, packed as text |
| `source/three-objects.src.js` | The 3D shapes before packing. After a change run `npm install`, `npm run build:3d` and `node build.mjs` |
| `docs/`, `licenses/`, `CREDITS.md` | Where the pictures, fonts and icons come from |

## Add an effect
1. Copy a block in `lib/effects/` and change it. `for` lists what it suits.
2. An effect made with one of the `fx...` tools plays on the design by itself. Give it two or more versions in `va`. Any other effect needs an entry with the same id in `LIVE` in `app/live-more.js`.
3. Run `node build.mjs`, then the checks.

## Run the checks
```
npm install
npx playwright install chromium
npm test
```
They open `consilo.html` in a hidden browser and take several minutes.

The prompt is only about the look and the movement. Never add exact pictures, sample words or the order of parts: `tests/app.cjs` checks this.

Write for people who do not know design words: say what it does and where to look.

## How single changes are kept
`S.s` is the whole design. `S.o['*bt']` holds changes to all buttons, and `S.o['hero.bt.0']` to one. The prompt lists the single ones under "Things that are different on purpose".

## Adding pictures, fonts, icons or code by others
- Only use what is free to share: public domain or CC0 pictures, OFL or Apache fonts, MIT icons and code. Put each one in `docs/` or [CREDITS.md](CREDITS.md) with its link and licence.
- No company logos, client work or private pictures.
- Write effects yourself. Do not copy them from other effect libraries.

## Sending a change
Open an issue first for anything big. For a pull request, say what people will notice, include the rebuilt `consilo.html`, and say which checks you ran. Your change is shared under the same MIT licence.
