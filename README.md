# A Little Surprise For You 🎉

A chaotic, wholesome birthday experience for an awesome friend.
One route (`/`), two states:

- **Before December 8** → `PreBirthdayScreen`: advance wishes + live countdown.
- **December 8 onwards (same year)** → `BirthdayExperience`: reveal, music,
  hero, letter, memories, friendship cards, cake, and final surprise.
  The midnight flip is automatic — no refresh, no extra routes.

## Personalize (only file you need)

`src/birthdayConfig.js` — name, date, song, messages, reasons, memories.

## Replace the song

Drop a file at `public/assets/birthday-song.mp3`. No code changes needed.
If missing, a built-in WebAudio Happy Birthday melody plays as fallback.

## Add photos

Drop images into `public/assets/memories/` and list them in
`birthdayConfig.memories` with optional captions.

## Run

```bash
npm install
npm run dev
```

## Preview modes (no waiting needed)

- Birthday mode: `http://localhost:5173/?preview=birthday`
- Countdown mode: `http://localhost:5173/?preview=waiting`

## Build

```bash
npm run build
npm run preview
```
