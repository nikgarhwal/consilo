# Consilo
Pick a look, see it straight away, and copy a design prompt into any AI.

![Consilo with the menu on the left and a website design on the right](docs/screen.png)

Most AI designs look the same because "make it modern" says very little. In Consilo you choose the colours, type, shapes, pictures and movement by eye. It then writes them down as a clear prompt for the AI you already use.

## Download and run
1. On this page, press the green **Code** button, then **Download ZIP**.
2. Unzip it.
3. Double-click **`consilo.html`**. It opens in your browser.

That is all. There is nothing to install and no account.

With Git: `git clone` this repository and open `consilo.html`.

## What you need
| To do this | You need |
|---|---|
| Use Consilo | A computer with a recent Chrome, Edge or another Chromium browser. About 60 MB of disk space |
| Change the code and rebuild | [Node.js](https://nodejs.org) 18 or newer. No packages |
| Run the checks | Node.js, then `npm install` and `npx playwright install chromium` |

It has been tested in Chromium only. Firefox and Safari should be close, but nobody has checked them yet. It is made for a computer screen, not a phone.

## How to use it
1. **Choose what you are making**: website, app, logo, poster, pamphlet, card and more.
2. **Pick a style.** It sets the colours, fonts, shapes and surfaces at once. Change any of them in the left menu and the big screen follows.
3. **Add movement.** Under "Movement and effects", choose a ready-made set or open the effects library. Point at an effect to try it on your design. Click to switch it on, click again to switch it off, and press "Change" for its versions and settings.
4. **Change one thing only.** Click a button, panel, headline, picture or icon on the big screen, and the menu changes just that one.
5. **Press "Copy prompt for AI"** and paste the text into your AI, together with what your project is about.

![The effects library, open over a design](docs/effects.png)

## What the prompt says, and what it leaves out
It describes the design: colours, type, surfaces, picture style, effects and movement.

It does not describe a layout, name the sample pictures or repeat the sample words. Those are only there so you can see the style. The AI works out the layout from your real content.

## What is inside
- 12 things to make, 174 styles and 61 looks for kinds of business
- 197 effects with 616 versions, and 27 reactions to pointing and pressing
- 94 fonts, 2,658 icons and 287 free museum pictures
- 21 3D shapes in 14 materials

## Privacy
Consilo is one file that runs in your browser. It loads nothing from the internet and sends nothing anywhere. Pictures you add stay on your computer.

## Good to know
- The file is 24 MB, because the fonts and pictures are inside it. The first opening can take a few seconds.
- The effects for AR, VR and Lottie are previews that imitate the look. The prompt asks your AI to build the real thing.
- AIs differ. If yours ignores part of the prompt, ask it to check its work against the list.

## Change it
Read [CONTRIBUTING.md](CONTRIBUTING.md) for where everything is and how to add a style or an effect. Then run:
```
node build.mjs
```
This puts all the parts back into `consilo.html`.

## Licence
Consilo is under the [MIT licence](LICENSE): use it, change it and share it, also for paid work. The fonts, icons, pictures and 3D library inside keep their own free licences, listed in [CREDITS.md](CREDITS.md). What you make with it is yours.
