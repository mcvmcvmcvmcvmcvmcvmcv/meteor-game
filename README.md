# Meteor

A soulslike singing trainer: unforgiving, grindy, and fair. You are a meteor, a burning rock falling through a cave shaped by a song. Only your voice keeps it burning. Every note of the melody is a gap in the cave at that pitch. Sing higher to rise, lower to sink, and hold the note to drift through.

The folder is still called `pitch-lane-helicopter`: the game began as a helicopter and became a meteor when it turned Souls-like.

It's built from the [Pitch Lane](../pitch-lane) singing trainer and uses the same pitch detection, choir and phone support.

## How it plays

The game itself explains nothing: the menu is just the title, the levels and Settings, and dying only says **Extinguished**. This section is the only place the rules are written down.

- **Your range:** the game opens on a screen where you pick your range: deep bass, bass, baritone, tenor, alto or soprano. Each shows the lowest and highest note you'd sing across all the songs on show, locked ones included (A2–E4 for a baritone; Auld lang syne alone is C3–D4). Your last pick is highlighted, and **Your voice** in the menu still fine-tunes it a semitone at a time.
- **The campaign:** you start with one song. The next isn't shown at all until you unlock it:
  1. Auld lang syne
  2. Tutorial (die 25 times on Auld lang syne, or beat it)
  3. O come, O come, Emmanuel
  4. The leaving of Liverpool
  5. The parting glass
  6. Holy, holy, holy
  7. The rising of the moon
  8. Preab san ól
  9. Willy o'Winsbury
  10. O virtus Sapientiae
  11. The rocky road to Dublin
  12. Auld lang syne, hard (one and a half times the speed, with walls half a semitone either side)

  From the third on, you unlock each by beating the one before. `CAMPAIGN` near the top of the level list in `index.html` sets the songs, their order and the deaths. **Reset progress** in Settings starts it over.

  Add `?songbook` to the address (https://mcvmcvmcvmcvmcvmcvmcv.github.io/meteor-game/?songbook) to have the campaign's songs all unlocked, plus Tutorial narrow (the same treatment as the hard Auld lang syne) and Ode to joy (the choral melody from Beethoven's Ninth, sung to Schiller's German words). `SONGBOOK_EXTRA` picks those. Progress is saved per song, so it carries over between the two addresses.

  Still in the game but hidden: Go down Moses, Drunken sailor, Amazing grace, Scarborough Fair, The Skye boat song, Come Thou fount, The Wellerman, The wild rover and Danny boy.

  Where the newer songs come from:
  - Tutorial is the major scale, down and back up, sung to the opening words of Auld lang syne.
  - The leaving of Liverpool is a traditional sailors' song, but it was only written down around 1940 and first published in 1951 (by William Doerflinger, from the singing of Richard Maitland). Check its rights before selling the game.
  - The parting glass (verse 1) is traditional, from the 18th century.
  - O virtus Sapientiae is by Hildegard von Bingen (12th century). The notes follow a published transcription of the Riesencodex manuscript, checked against a second one. Chant has no written rhythm, so the note lengths are ours: even notes, with room to breathe at the end of each phrase.
  - The rising of the moon (verses 1 and 2) has words by John Keegan Casey, from the 1860s, to the tune of The wearing of the green.
  - Preab san ól (verse 1, in Irish) has words by Riocard Bairéad, who died in 1819. The English version people sing is newer and isn't used.
  - Willy o'Winsbury is a traditional ballad (Child 100), to the tune of Fause Foodrage, which it's been sung to since the 1960s. Verse 2 is from Child's collection.
  - The rocky road to Dublin (verse 1 and chorus) has 19th-century words by D. K. Gavan, close to the version printed in 1901.
- **Next note:** small glowing dots at the next turn lead from the note you're on to the one coming, one for each semitone (piano keys, black ones included): four dots up means four keys up, and the last dot is the note itself. Only the next turn has them; once you've made it, the ones after fade in.
- **Souls:** pale motes run along the middle of each note. You only gather one when you're close to the note: within 45% of the distance to the walls, about a third of a semitone on Auld lang syne. The share you gather sets your stars:
  - ★ for finishing
  - ★★ for 60% of the souls
  - ★★★ for 85% of the souls
- **Silence:** go quiet and the meteor floats for half a second, then falls, slowly at first. From the middle of a gap on Auld lang syne that's about 1.2 s of silence before you touch the floor: enough for a quick catch breath. A longer breath needs the breath meter. Rests in the song open into wide caverns where you can breathe and land.
- **Breath meter:** hold **Space** (or the **Breathe** button on a phone) to hold the meteor where it is while you take a breath; it burns brighter while you do. It starts empty every time the song does, and fills over about 12 s whenever you aren't using it. A full meter lasts about one breath (1.5 s). Once it runs dry you have to let go before it works again. Walls still count while you hover, and souls are only gathered while you sing. Pause is on **Esc** or **P**.
- **Deaths:** touching a wall puts you out. The cave never gets easier, however often you die. You get better. Dying brings up **Extinguished**, which burns out a letter at a time, and you start the song again from the beginning. There are no checkpoints: a song has to be sung clean all the way through. The reference tone plays its first note. You start each level, and wake after each death, in the middle of the cave rather than on the first note: finding it is up to you.
- **Death count:** each level card shows its deaths and attempts. The end card shows them too, along with how many times you've cleared the song.
- **Timing:** with the microphone, the game judges you about 0.1 s behind the music, and draws the cave the same way. A voice, and the pitch detection listening to it, always arrive a moment after the beat. Where one note leads into the next, the walls of both notes stay open for a moment.
- **Your voice:** sets the song's starting note. The meteor follows the pitch you really sing, so singing high takes you up to the ceiling. A cyan dot shows where your voice is steering, and an arrow appears if your pitch is above or below the screen. If you keep singing well above or below the song, the game suggests a voice setting that fits, and after a death it offers to restart the song in your range. **Any octave counts** (in Settings, off by default) moves your pitch into the octave of each note instead.
- **Microphone level:** the game learns how loud your mic's background is and starts hearing you at twice that, so quiet mics work too. Once it hears you, it keeps hearing you as long as you stay a little above the background, and the background never creeps up while you sing. (An iPhone with wired EarPods records about twenty times quieter than a laptop.) Add `?mic` to the address to see what the mic is hearing.
- **Crackle:** a voice can crackle for a moment in a way that measures as exactly an octave lower. When a steady voice seems to drop an octave, the game keeps it where it was, even while you slide to the next note. It believes the drop once it has lasted as long as the singing before it (1.5 s at most). The parting glass drops 9 semitones in one go, so a drop that lands by the note the song has just come to is always believed.
- **Your Mic** (after you pick your range, and **Calibrate mic** in Settings): it says what it's for, then asks for the microphone and takes two seconds of silence and a held note at your usual volume. The meteor on that screen is a cold rock until it hears you. The game then uses your measured levels instead of guessing. Drag the line on the level bar to change how loud you must be to be heard. **Automatic** (from Settings) goes back to guessing. Once calibrated, if you're still as loud as singing but the pitch is unclear (a rough or breathy patch), the meteor floats for up to a second longer before that counts as going quiet. A calibration only applies to the microphone it was made with; when the game opens with that microphone again, it goes straight to Ready, with **Again** to redo it.
- **Record runs** (in Settings, off by default): keeps a history of every run and why each death happened, on your device only. After a death, press **R** (or tap **Report**, also on the Paused and end cards) to save a report. It holds the whole run frame by frame, your settings, the name of your microphone and its last 20 seconds of sound, so only send it to someone you'd let hear it. On a phone it opens the share sheet. `tools/read-report.sh report.json` (Mac) explains the deaths and replays the sound through the current pitch detector.
- **Always widescreen:** the game is never narrower than 16:9. A taller window gets black bars above and below, and on a phone or tablet held upright the game is turned on its side, so you hold the device sideways.
- **Full screen:** a button at the top right of the menu and of the HUD, or **F**. iPhone Safari can't make a page full screen, so on an iPhone the menu's button explains how to add the game to the Home Screen; opened from its icon it fills the screen (with its own saved progress, separate from Safari's). The button is hidden once it's opened that way.
- **Choir:** turned off for now. The choir code from Pitch Lane (guide notes, sing along) is still in the game, but its settings are hidden and it never plays, even if you had it on before.
- **Touch / mouse input** (in Settings): steer with a finger or the pointer instead of your voice.

Every song is public domain or traditional. The melodies were checked against published scores and transcriptions.

## Look

Each level can have its own theme (`THEMES` in `index.html`, picked by a level's `theme`); without one it's the cave. A theme changes only how a level looks, never its walls or timing.

- **Auld lang syne** (both versions) is Hogmanay in the Highlands, at the last light of the old year. Bonfires burn on snow-dusted hills above a loch, torches climb the braes from a cottage by the burn, and two old pines stand together, for the song's "we twa hae run about the braes". The falling embers come from the fires.
- **Tutorial** (both versions) crosses an Alpine pass on a grey, rainy day, under an overhang of cave rock and over a slope of pines, with snowy peaks, wooded hills and the silhouette of a ruined castle behind.
- **The leaving of Liverpool** follows the west coast of Ireland in a drizzle, under cave rock and over wet grass, with sea cliffs, walled fields, the silhouettes of a ruined abbey and its round tower, standing stones, wind-bent hawthorns and a tall ship on the horizon.

Pixel art. The cave, meteor and souls are painted on a small canvas, then scaled up with hard edges. The pixel size follows the screen and the song's range, about 2–3 CSS px per pixel. Text (keys, syllables, lyrics) is drawn on top at full resolution. The fonts are Pixelify Sans for text and Jacquard 12, a blackletter pixel face, for titles and Extinguished; both come from Google Fonts. The meteor is a small rock wrapped in fire drawn fresh every frame from a heat field, so it flickers and its tail streams and waves behind it; it lights the cave around it. The app icon is the same meteor.

## Run it

Serve the folder and open it in a browser:

```bash
python3 -m http.server 8767 --bind 127.0.0.1
```

Then go to http://127.0.0.1:8767.

Browsers only allow the microphone on `https://` pages or on localhost. To play on a phone, host the folder on an HTTPS site.

Progress and settings are saved in the browser.

Adding `?debug` to the URL exposes `window.__heli` for automated tests, for example to step the game with a scripted singer.
