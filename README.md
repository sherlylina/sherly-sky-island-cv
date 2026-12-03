# Sherly Anjelina: Sky Island CV Next.js

An interactive pixel-art CV built with Next.js. Walk a girl with long curly black hair around a floating sky island covered in pink sakura trees, and visit seven buildings to read the CV. All art is drawn in code and all sound is synthesised live, so there are no image or audio assets to license.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
# static export preview
npm run build && npx serve out
```

## Deploy to GitHub Pages

1. Create a GitHub repository and push this project to the `main` branch.
2. Go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Each push to `main` builds the static export (`out/`) and deploys automatically.

If the repository is named `<username>.github.io`, it publishes at `https://<username>.github.io/`. Any other repository name publishes at `https://<username>.github.io/<repo-name>/`, and `next.config.mjs` sets `basePath` automatically during the GitHub Actions build.

## How to play

| Action | Control |
| --- | --- |
| Move | W A S D or arrow keys |
| Walk anywhere | Click or tap the ground (tap a house or a friend to walk there and enter) |
| Enter / talk | E, Enter, Space, or the on-screen button |
| Fast travel | M, or the pin button at the top right |
| Quest log | Q, or the scroll button at the top right |
| Sound | Speaker button at the top right |
| Plain-text CV | "Open Quick Read" on the title screen, or the document button (`/cv`) |

Progress (level, visited houses, badges, read quests, sound setting) is saved in the browser's localStorage. Returning visitors get a "Welcome back" message. You start at LV 1 and level up to LV 7 by exploring.

## The island

| House | Section |
| --- | --- |
| Cottage (mushroom roof) | About |
| Library (dome) | Education |
| Academy (wizard tower) | Courses and certificates |
| Castle | Work experience |
| Workshop (gears, smoke) | Projects, shown as quests |
| Greenhouse | Skills |
| Post Office (balloon, mailbox) | Contact (email and WhatsApp) |

Friends: Mochi the sky cat and Luma the fairy.

## Editing the content

Everything lives in `src/data/cv.ts` (text, links, dates, skill levels, NPC dialogue, contact details). Project screenshots are in `public/images/`. The phone number is turned into a WhatsApp link automatically (a leading `0` becomes `62`).

## Code map

- `src/game/world.ts` building layout, walkable area, NPC positions
- `src/game/sprites.ts`, `ground.ts`, `sky.ts`, `draw.ts` pixel art
- `src/game/engine.ts` game loop, collision, A* click-to-walk, fast travel
- `src/game/audio.ts` Web Audio music and sound effects
- `src/game/state.ts` XP, levels, badges, save data
- `src/components/` HUD, modals, title screen, quest log, dialogue

## Credits and License

- **Code & pixel art**: Written for Sherly Anjelina, licensed under the [MIT License](LICENSE). All pixel-art sprites, characters, buildings, and Web Audio sound effects are generated in code.
- **Fonts**: [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P) and [VT323](https://fonts.google.com/specimen/VT323) via Google Fonts, licensed under the SIL Open Font License.
- **Screenshots**: Project and certificate images in `public/images/` belong to their respective organizations.
