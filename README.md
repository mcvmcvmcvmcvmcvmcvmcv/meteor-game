# Pitch Lane Helicopter

A singing game: your voice flies a helicopter through a cave shaped by a song. Every note of the melody is a gap in the cave at that pitch. Sing higher to climb, lower to dive, and hold the note to fly through.

It's built from the [Pitch Lane](../pitch-lane) singing trainer and uses the same pitch detection, choir and phone support.

## How it plays

- **Levels:** 11 songs from easy to hard. Each is faster than the one before, with a narrower cave and walls that wear the hull down quicker. Finishing a level unlocks the next.
  1. Hot cross buns
  2. Mary had a little lamb
  3. Ode to joy
  4. Twinkle, twinkle
  5. Are you sleeping
  6. Jingle bells
  7. Row, row, row your boat
  8. Amazing grace
  9. Auld lang syne
  10. Holy, holy, holy
  11. The wild rover
- **Gems:** gems run along the middle of each note. The share you collect sets your stars:
  - ★ for finishing
  - ★★ for 60% of the gems
  - ★★★ for 85% of the gems with no crashes
- **Silence:** go quiet and the helicopter hovers for a moment, then sinks. Rests in the song open into wide caverns where you can breathe and land.
- **Crashes:** scraping a wall wears down the hull. A crash sends you back to the start of the lyric line, and the reference tone plays its first note. After two crashes on the same line, the cave there gets wider, and wider again after four. The gems stay just as hard to collect.
- **Your voice:** sets the song's starting note, so every song fits your range. With **Any octave** on, singing an octave off still counts.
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
