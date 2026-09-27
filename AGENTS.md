<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project decisions
- Game images (box mockup, logo, card sets) are served from direct postimg.cc URLs centralized in `src/lib/assets.ts` — never reference `/src/assets/*.asset.json` in components. Why: user wants hotlinkable external URLs they can update in one place; `src/lib/assets.ts` is the single edit point (favicon stays a real file in `public/`).
