# Portfolio

A minimal static slideshow for images and video. No header, no chrome —
just an arrow on either side of the screen to step through your work.

## Adding your media

1. Drop your `.jpg`, `.png`, `.mp4`, or `.pdf` files into the `media/` folder.
2. Open `script.js` and list the filenames, in order, in the `MEDIA` array:

```js
const MEDIA = [
  "shot-01.jpg",
  "reel.mp4",
  "shot-02.jpg",
];
```

That's it — the site reads that list top to bottom.

A `.pdf` is embedded as a scrollable frame with its own built-in page
controls (via the browser's native PDF viewer), rather than being resized
to fill the screen like an image. A multi-page PDF stays as a single
slide in the sequence — your left/right arrows move to the next asset,
and the visitor scrolls within the frame to see additional pages.

## Viewing it locally

Just open `index.html` in a browser, or run a tiny local server from this
folder (needed for video to load correctly in some browsers):

```
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Controls

- Click the left/right arrows
- Arrow keys (← →) on desktop
- Swipe left/right on mobile

## Deploying (e.g. GitHub Pages)

1. Push this folder to your `Portfolio—WxTite` repository.
2. In the repo settings, enable **GitHub Pages** and point it at the
   `main` branch, root folder.
3. Your site will be live at `https://<your-username>.github.io/Portfolio—WxTite/`.

Note: some hosts don't handle the em dash (`—`) or spaces in URLs cleanly.
If you run into issues, renaming the repo to something like
`portfolio-wxtite` (no special characters) is the safest bet — GitHub
Pages, and links you send to an employer, will behave more predictably.
