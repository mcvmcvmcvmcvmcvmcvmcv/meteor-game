# Pitch lane

A singing practice game in one HTML file. Notes scroll toward you, a line shows the pitch you're singing, and you keep the line inside the notes.

- Exercises: long tones, warm-ups, scales, arpeggios, octave leaps, two folk tunes, "Holy, holy, holy", "Amazing grace", "The wild rover" and "Auld lang syne" with lyrics, and random melodies
- Click any note to start from it (scroll, drag or use the overview strip to look through the song)
- Auto-reset mode, with a difficulty slider that sets how far off you can be (±100¢ to ±10¢) and for how long
- A choral reference tone, plus a choir that plays guide notes or sings along with you
- Mouse input, for trying it without a microphone

## Run it

Browsers only allow the microphone on secure pages, so serve the file from localhost:

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Then open http://127.0.0.1:8765 and allow the microphone. Use headphones when the choir is on.
