# the little world of Kunj ♡

A small, hand-drawn website made for one person. It's plain HTML, CSS and JavaScript, so there's nothing to install and no build step.

## What's inside

| Place | What it does |
|---|---|
| Entrance | A cottage at dusk with drifting clouds and fireflies. The lines fade in one by one, and tapping anywhere shows them all at once. |
| Her story | Six illustrated chapters. The page colour changes as she scrolls. Chapter 3 shows her real Instagram post in a scrapbook frame. Chapter 4 has the gift shop and the hamper builder. Chapter 5 has her YouTube Short. |
| A quiet room | "You are more than everything you do." The reminders arrive one at a time like a conversation, and she taps a reply to get the next one. |
| Happiness garden | 9 patches. Plant a seed, water it three times, and it blooms into a flower with a message (22 of them). The sun warms up, a bee and a rainbow appear, and more butterflies come as it fills. There's also a snail, a stone and a ladybug with secrets. |
| Smile button | 107 messages: silly lines, true facts, hugs, bad jokes, mini challenges and gentle reminders. None repeats until she has seen them all. |
| Playground | Catch stars, feed Mochi the cat, pop clouds, memory match, make a wish, and a link to the hamper builder. All of them work with touch. |
| Letter library | 7 "open when…" letters. Envelopes she has opened stay marked. |
| Creator's corner | The featured Short, her links, and a grid of more videos. |
| 7 hidden stars | They're hidden across the sections. Finding all seven unlocks the secret constellation. The ☆ button in the top bar gives hints. |
| Daily surprise | The envelope button in the top bar. Each day gives a new message, joke, small activity, doodle and flower, and a small animation plays once that day. There are no streaks or counters, so missing a day costs nothing. |
| Ending | A night-time scene with the goodnight message. |

Progress is saved in the browser with `localStorage`. That covers the stars, garden, letters, hamper, wishes, the cat's tummy and the smile order.

## Run it on your computer

Some things don't work if you double-click `index.html`. The site works, but **the Instagram embed needs a real web address**. Run a tiny local server from this folder instead:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

(or `npx serve .`)

## Put it online (free)

Pick one:

- **Netlify Drop**: go to https://app.netlify.com/drop and drag the whole folder in. You get a link in about 10 seconds.
- **GitHub Pages**: push the folder to a repo, then go to Settings → Pages → "Deploy from branch" → `main` / root.
- **Vercel**: `npx vercel` inside the folder, then accept the defaults.

The page has `noindex` set so search engines won't list it. Anyone who has the link can still open it, though, so share it only with her.

## Editing — everything is in `js/content.js`

You never need to touch the other files.

- **Text**: every line she reads (story, reminders, letters, garden messages, smile messages, daily surprises, ending) is in plain lists. Edit the words, add lines, or remove lines.
- **Her Instagram profile / YouTube channel**: fill in `links.instagramProfile` and `links.youtubeChannel`. If they're left empty, their buttons stay hidden.
- **More videos**: add entries to `moreVideos`:
  ```js
  { type: "youtube",   id: "VIDEO_ID", title: "a caption" },
  { type: "instagram", url: "https://www.instagram.com/reel/XXXX/", title: "a caption" },
  ```
  Empty frames say "saving a spot for the next one".
- **Photos (optional)**: put images in `assets/photos/` and set `photos.chapter1`, `photos.chapter4` or `photos.ending`. Each one appears as a tilted polaroid.
- **Music (optional)**: music stays off until she taps the ♪ button. By default it plays a soft music-box tune that the browser makes itself, so there's no file to download. To use your own track, put an mp3 in `assets/music/` and set `music: "assets/music/your-song.mp3"`.

After editing, refresh the page. If you've deployed it, re-upload the folder.

## The star video

Once she has found all 7 stars and the constellation message finishes, a **"one more thing… ♡"** button plays a 20-second film of her photos. It's cut to "Indrajaalam" (0:06–0:26) with push-ins, glow transitions, lines that write themselves and a "KUNJ'S FLASHBACK" title card.

- File: `assets/video/kunj-flashback-v3.mp4`, with its cover image `kunj-flashback-poster.jpg`.
- To use a different film, replace that file and keep the same name, or change `montage.video` in `js/content.js`.

## Resetting progress (for testing)

Open the browser console and run:

```js
Object.keys(localStorage).filter(k => k.startsWith("kunjworld:")).forEach(k => localStorage.removeItem(k))
```

## Structure

```
index.html        page + hand-drawn SVG illustrations
css/style.css     all styling (palette at the top)
js/content.js     ALL the words, links, videos, photos — edit this
js/util.js        storage, flower drawing, modal, toast helpers
js/garden.js      the happiness garden + butterflies
js/hamper.js      the gift hamper builder
js/games.js       the playground
js/app.js         entrance, story, reminders, smiles, letters, studio,
                  hidden stars, daily surprise, ending, music
assets/           (optional) photos/ and music/
```

## Accessibility & performance

- Everything she can click is a real button and can be reached with the keyboard. The game tabs use arrow keys, and the star game works with ← →.
- Respects "reduce motion": animations are cut back, and the entrance and ending appear almost instantly.
- Text uses soft contrast but stays readable, and focus outlines are visible.
- No frameworks. Videos load only when she taps play, and the Instagram embed loads only when she scrolls near it. Animations pause when they're off-screen.

## Third-party things it talks to

- Google Fonts (Fraunces, Newsreader, Caveat)
- `instagram.com/embed.js`, only for the Chapter 3 post
- `youtube-nocookie.com` and `i.ytimg.com`, only for her videos

Nothing she types is sent anywhere. Wishes aren't even saved.
