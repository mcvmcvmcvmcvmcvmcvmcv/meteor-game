# Meteor

A soulslike singing trainer: unforgiving, grindy, and fair. You are a meteor, a burning rock falling through a cave shaped by a song. Only your voice keeps it burning. Every note of the melody is a gap in the cave at that pitch. Sing higher to rise, lower to sink, and hold the note to drift through.

The folder is still called `pitch-lane-helicopter`: the game began as a helicopter and became a meteor when it turned Souls-like.

It's built from the [Pitch Lane](../pitch-lane) singing trainer and uses the same pitch detection, choir and phone support.

## How it plays

- **Levels:** for now only three levels are shown. The first two start unlocked, and beating a level unlocks the next:
  1. Auld lang syne
  2. Do re mi (the major scale, sung in solfège: down from the top do, then back up)
  3. Holy, holy, holy (unlocked by beating Do re mi)

  The other nine songs are still in the game, just hidden: Go down Moses, Drunken sailor, Amazing grace, Scarborough Fair, The Skye boat song, Come Thou fount, The Wellerman, The wild rover and Danny boy. `SHOWN` near the top of the level list in `index.html` picks which songs appear and in what order. `OPEN_FROM_START` sets how many start unlocked.
- **Souls:** pale motes run along the middle of each note. You only gather one when you're close to the note: within 45% of the distance to the walls, about a third of a semitone on Auld lang syne. The share you gather sets your stars:
  - ★ for finishing
  - ★★ for 60% of the souls
  - ★★★ for 85% of the souls with no deaths
- **Silence:** go quiet and the meteor floats for half a second, then falls, slowly at first. From the middle of a gap on Auld lang syne that's about 1.2 s of silence before you touch the floor: enough for a quick catch breath. A longer breath needs the breath meter. Rests in the song open into wide caverns where you can breathe and land.
- **Breath meter:** hold **Space** (or the **Breathe** button on a phone) to hold the meteor where it is while you take a breath; it burns brighter while you do. It starts empty when a level begins and when you wake at a bonfire, and fills over about 12 s whenever you aren't using it. Lighting a new bonfire fills it at once. A full meter lasts about one breath (1.5 s). Once it runs dry you have to let go before it works again. Walls still count while you hover, and souls are only gathered while you sing. Pause is on **Esc** or **P**.
- **Deaths:** touching a wall puts you out. The cave never gets easier, however often you die. You get better. Dying brings up **Extinguished** and you wake at the last **bonfire** you lit, and the reference tone plays its first note. You start each level, and wake after each death, in the middle of the cave rather than on the first note: finding it is up to you.
- **Bonfires:** checkpoints at the start of the song and then at a line start every 15 s or more of song. Short songs have only the first one, so the whole song has to be sung clean. Reaching a bonfire lights it and refills your breath.
- **Death count:** each level card shows its deaths and attempts. The end card shows them too, along with how many times you've cleared the song.
- **Timing:** with the microphone, the game judges you about 0.1 s behind the music, and draws the cave the same way. A voice, and the pitch detection listening to it, always arrive a moment after the beat. Where one note leads into the next, the walls of both notes stay open for a moment.
- **Your voice:** sets the song's starting note. The meteor follows the pitch you really sing, so singing high takes you up to the ceiling. A cyan dot shows where your voice is steering, and an arrow appears if your pitch is above or below the screen. If you keep singing well above or below the song, the game suggests a voice setting that fits, and after a death it offers to restart the song in your range. **Any octave counts** (in Settings, off by default) moves your pitch into the octave of each note instead.
- **Top speed:** the meteor rises and falls at most 36 semitones a second, so the 9-semitone leap in Auld lang syne takes a quarter of a second. It never jumps straight to your pitch, even when you start singing after a pause; it travels there.
- **Pitch detection:** the microphone goes through a gentle low-pass filter at 1500 Hz before pitch detection. It cuts breath noise and sibilants and leaves sung notes, which stay under about 1 kHz. Once you're singing, softer sound still counts, down to a fifth of how loud you've just been, so a quiet head voice on a high note isn't taken for silence. A reading that suddenly lands an octave below what you're singing is treated as the detector slipping (a crack or a strained high note) and folded back up, unless it lasts about 0.13 s. A sudden drop to a low pitch while the sound gets much quieter is treated as you stopping, so a hum in the room can't take over.
- **Choir:** can play guide notes or sing along, as in Pitch Lane. Wear headphones so the mic only hears you.
- **Touch / mouse input** (in Settings): steer with a finger or the pointer instead of your voice.

Every song is public domain or traditional. The melodies of the songs added most recently were checked against the scores in their Wikipedia articles.

## Look

Pixel art. The cave, meteor, bonfires and souls are painted on a small canvas, then scaled up with hard edges. The pixel size follows the screen and the song's range, about 2–3 CSS px per pixel. Text (keys, syllables, lyrics) is drawn on top at full resolution. The fonts are Pixelify Sans for text and Jacquard 12, a blackletter pixel face, for titles, Extinguished and Bonfire Lit; both come from Google Fonts. The meteor is a small rock wrapped in fire drawn fresh every frame from a heat field, so it flickers and its tail streams and waves behind it; it lights the cave around it. The app icon is the same meteor.

## Run it

Serve the folder and open it in a browser:

```bash
python3 -m http.server 8767 --bind 127.0.0.1
```

Then go to http://127.0.0.1:8767.

Browsers only allow the microphone on `https://` pages or on localhost. To play on a phone, host the folder on an HTTPS site.

Progress and settings are saved in the browser.

Adding `?debug` to the URL exposes `window.__heli` for automated tests, for example to step the game with a scripted singer.
