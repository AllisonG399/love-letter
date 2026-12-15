# Love Letter

[![CI](https://github.com/AllisonG399/love-letter/actions/workflows/ci.yml/badge.svg)](https://github.com/AllisonG399/love-letter/actions/workflows/ci.yml)

A React app for making a digital love letter and sending it as a link.

**Live demo:** https://allisong399.github.io/love-letter/

![Playing through a Story Card](docs/demo.gif)

There are two kinds of cards:

- **Static Card** - a single message in an envelope the recipient opens.
- **Story Card** - a short interactive story built from memories, photos, and things you want to tell the person.

There's no backend. Everything about the card lives in the link itself.

## Features

### Static Card

You fill in who it's to, who it's from, the message, a passcode, how long the link should last (1, 3, or 7 days), an envelope color, and the emoji that bursts out when the envelope opens.

The recipient opens the link, enters the passcode, and clicks the envelope to read the letter.

### Story Card

Everything from the Static Card, plus:

- Up to 3 memories, each with a description and an optional date, location, and photo
- "The way you..." / "Makes me feel..."
- Four favorite things about the person
- Up to 5 "things I don't say enough"

The recipient moves through the story one scene at a time:

1. **Cover** - a wall of hearts that clears away when the story starts
2. **Intro** - the envelope and main message
3. **How you make me feel** - typed out after each reveal
4. **Memories** - a stack of postcards and polaroids to swipe or click through
5. **Favorite things** - a constellation of hearts to tap
6. **Things I don't say enough** - notes that come out of an envelope one at a time

The next arrow unlocks once a scene is finished. The Story Card form also has a live preview, so you can play through the story before making the link.

| | Static Card | Story Card |
| --- | :---: | :---: |
| Message, passcode, expiration | ✓ | ✓ |
| Envelope color and emoji burst | ✓ | ✓ |
| Memories with photos | | ✓ |
| Feelings, favorite things, notes | | ✓ |
| Scene-by-scene viewer | | ✓ |

## How it works

```text
Form -> validate -> build card object -> JSON -> deflate (pako) -> base64url -> link

Link -> decode -> check fields -> check expiration -> passcode -> card
                       |                 |
                 invalid link      expired message
```

- Card data is compressed with [pako](https://github.com/nodeca/pako) and encoded as base64url so it fits in the URL hash.
- Photos are resized to 300px wide and converted to WebP in the browser before encoding.
- The viewer checks the decoded data before using it and shows a separate screen for broken links and expired links.
- Routing is done by hand with the URL hash (`#/create/story`, `#/vs/<data>`, etc.), which also keeps the card data out of server logs.

## Tech stack

- React 18
- Vite
- Framer Motion
- pako
- Font Awesome
- Vitest
- GitHub Pages (via `gh-pages`)

## Running locally

```bash
npm install
npm run dev
```

Other scripts:

```bash
npm run build    # production build in dist/
npm run preview  # serve the production build
npm run lint     # ESLint
npm test         # unit tests (Vitest)
npm run deploy   # publish dist/ to GitHub Pages
```

Every push and pull request runs lint, tests, and the build on GitHub Actions.

## Project structure

```text
src/
├── pages/          Landing, CreateMessage, CreateStory, ViewMessage, ViewStory
├── storyScenes/    IntroScene, MakeMeFeelScene, MemoriesScene,
│                   FavoriteThingsScene, ToBeSaidScene
├── components/     StoryPlayer, Envelope, PasscodeGate, RevealOverlay,
│   │               ExpirationBanner, InvalidCard, Navbar, Footer
│   └── animations/ StoryCover, Sparkles, MainHearts, FullScreenHearts
├── hooks/          useExpiration, useTimers
├── utils/          encode, getCardFromURL, compressImage, color, formatTime
│                   (+ .test.js files for each except compressImage)
├── styles/
└── assets/
```

Each story scene is its own component that gets its data as props and calls `onComplete` when the recipient has finished it. `StoryPlayer` keeps the scenes in an array, so adding a scene means writing the component and adding one entry. The same player runs both the recipient's view and the live preview on the create page.

## Accessibility

- Every form field has a label, and validation errors are tied to their fields with `aria-invalid` and `aria-describedby`.
- The "leave this page?" modal traps focus, closes on Escape, and returns focus to whatever opened it.
- Scene changes and the expiration time are announced to screen readers.
- The letter and memory text are readable by screen readers, not just visible.
- Decorative hearts, sparkles, and emoji are hidden from screen readers.
- With reduced motion turned on, movement is removed: the letter appears without rising, the typewriter text shows at once, and the sparkles appear already settled.

## Security note

The passcode is a nice touch, not real protection. All of the card data, including the passcode, is in the link, and anyone with some know-how can decode it. Don't put anything in a card that you wouldn't want someone else to read.

## Known limitations

- Story Cards with photos make long links. Some messaging apps cut off very long URLs, so the create page shows a note when a link is long.
- Expiration is checked in the browser, so it's a soft limit.

## What I learned

- Structuring a multi-step experience so each scene stays independent
- Fitting a whole app's state into a URL and validating it on the way back in
- Using Framer Motion variants and `AnimatePresence` for enter and exit animations
- Making a custom modal accessible (focus trapping, Escape, focus restore)

## License

[MIT](LICENSE)
