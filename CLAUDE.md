# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A browser Arkanoid/Breakout game built with plain HTML, CSS, and JavaScript — **zero dependencies**. Per `README.md`, the game itself is not yet implemented; only assets and a spritesheet helper exist so far. New gameplay code is expected to use the Canvas 2D API (the spritesheet helper is canvas-based) and to add no build step, package manager, or framework.

## Current state

- No `index.html`, no game loop, no `specs/` folder yet — these are still to be created.
- Existing code: `assets/spritesheet.js` only.
- There is no build, lint, or test tooling. To run, open the eventual `index.html` directly in a browser (e.g. `xdg-open index.html`) or serve statically (`python3 -m http.server`). Do not introduce npm/bundlers unless asked.

## Spec-driven workflow (important)

This repo is configured for a two-phase spec-driven method via skills in `.agents/skills/` (`skills-lock.json` pins them from `Klerith/fernando-skills`). Respect this flow for any sizeable feature:

1. `/spec <description>` — designs a spec section by section, asking clarifying questions first. **Writes no code.** Output saved to `specs/NN-slug.md` in `Draft` state. The spec template is `.agents/skills/spec/template.md`.
2. `/spec-impl <NN-slug>` — implements an **approved** spec. It refuses to proceed unless the spec's status line means "Approved" (any language). It then creates and switches to a git branch `spec-NN-slug`, and implements **one plan step at a time, pausing for diff review** after each.

Key constraints baked into these skills:
- Spec status is advanced to `Approved` / `Implemented` **by the human, not the agent**.
- During `/spec`, never write code; during `/spec-impl`, implement exactly what the spec says — surface disagreements as observations, don't silently change behavior.
- Replies follow the language of the initial prompt (README is in Spanish — expect Spanish).
- Note: this repo is currently **not** a git repo; `/spec-impl`'s branch steps require `git init` first.

## Assets and rendering

`assets/spritesheet.js` is the rendering layer over `assets/spritesheet-breakout.png`. Load it via `<script>` (it defines globals, not modules):

- `loadSpritesheet(cb)` — async loads the PNG into an offscreen canvas, then fires `cb` (and any queued callbacks). Call before drawing; all draw fns no-op until loaded.
- `drawSprite(ctx, name, x, y, w, h)` — `name` is a `SPRITES` key (`paddle`, `ball`) or `block_<color>` (e.g. `block_red`) resolving into `SPRITES.blocks`.
- `drawFrame(ctx, frame, x, y, w, h)` — draws an arbitrary `{sx,sy,sw,sh}` rect; used for animations.
- `EXPLOSION_FRAMES` (per block color, 4 frames each) + `EXPLOSION_DURATION` (150ms) drive block-break animations.

Block colors available: `gray, red, yellow, cyan, magenta, hotpink, green`. Sounds in `assets/sounds/`: `ball-bounce.mp3`, `break-sound.mp3`.

Code style in the existing JS: 2-space indent, spaces inside parens (`fn( arg )`), single quotes.
