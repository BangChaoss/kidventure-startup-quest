## Project decisions

- Game images (box mockup, logo, card sets) are served from direct postimg.cc URLs centralized in `src/lib/assets.ts` — never reference `/src/assets/*.asset.json` in components. Why: user wants hotlinkable external URLs they can update in one place; `src/lib/assets.ts` is the single edit point (favicon stays a real file in `public/`).
