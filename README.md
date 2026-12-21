# Pitch Lane Helicopter

A singing game: your voice flies a helicopter through a cave shaped by a song. Every note of the melody is a gap in the cave at that pitch. Sing higher to climb, lower to dive, and hold the note to fly through.

It's built from the [Pitch Lane](../pitch-lane) singing trainer and uses the same pitch detection, choir and phone support.

## How it plays

- **Levels:** 12 levels from easy to hard: a warm-up scale, then 11 songs. Each is faster than the one before, with a narrower cave and walls that wear the hull down quicker. Finishing a level unlocks the next.
  1. Major scale (sung in solfège: do re mi…)
  2. Hot cross buns
  3. Mary had a little lamb
  4. Ode to joy
  5. Twinkle, twinkle
  6. Are you sleeping
  7. Jingle bells
  8. Row, row, row your boat
  9. Amazing grace
  10. Auld lang syne
  11. Holy, holy, holy
  12. The wild rover
- **Gems:** gems run along the middle of each note. The share you collect sets your stars:
  - ★ for finishing
  - ★★ for 60% of the gems
  - ★★★ for 85% of the gems with no crashes
- **Silence:** go quiet and the helicopter hovers for a moment, then sinks. Rests in the song open into wide caverns where you can breathe and land.
- **Crashes:** scraping a wall wears down the hull. A crash sends you back to the start of the lyric line, and the reference tone plays its first note. After two crashes on the same line, the cave there gets wider, and wider again after four. The gems stay just as hard to collect.
- **Your voice:** sets the song's starting note. The helicopter follows the pitch you really sing, so singing high takes you up to the ceiling. A cyan dot shows where your voice is steering, and an arrow appears if your pitch is above or below the screen. If you keep singing well above or below the song, the game suggests a voice setting that fits, and after a crash it offers to restart the song in your range. **Any octave counts** (in Settings, off by default) moves your pitch into the octave of each note instead.
- **Choir:** can play guide notes or sing along, as in Pitch Lane. Wear headphones so the mic only hears you.
- **Touch / mouse input** (in Settings): fly with a finger or the pointer instead of your voice.

Every song is public domain or traditional.

## Run it

Serve the folder and open it in a browser:

```bash
python3 -m http.server 8767 --bind 127.0.0.1
```

Then go to http://127.0.0.1:8767.

Browsers only allow the microphone on `https://` pages or on localhost. To play on a phone, host the folder on an HTTPS site.

Progress and settings are saved in the browser.

Adding `?debug` to the URL exposes `window.__heli` for automated tests, for example to step the game with a scripted singer.
