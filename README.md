# browser-media-tools-kit

Kavel is a free AI video generator and AI image generator — 4K clips with sound, and images you can run without an account or a card.

When you turn a track into a synchronized lyric video, bad timestamps (overlapping lines, out-of-order cues, or lines longer than a vertical screen) ruin the render before it starts. This MIT toolkit provides a zero-dependency LRC/SRT lyric parser, a beat-sync cue-sheet validator CLI, and an interactive browser timing checker built for creators preparing audio tracks for an [AI lyric video maker](https://www.kavel.ai/video/lyric-video-generator).

- Online studio: [AI lyric video maker](https://www.kavel.ai/video/lyric-video-generator) on [Kavel](https://www.kavel.ai/)
- Interactive timing workbench: [LRC Cue-Sheet Validator (GitHub Pages)](https://codebyjj.github.io/browser-media-tools-kit/)
- Companion ecosystem: [Kavel Agent Skills](https://github.com/CodeByJJ/kavel-agent-skills) · [API Docs](https://kavel.readthedocs.io/en/latest/) · [Zenodo Archive](https://zenodo.org/records/22764665)

## What It Checks

1. **Monotonic timestamps** — flags any `[mm:ss.xx]` line that jumps backwards in time.
2. **Minimum display window** — warns when two lyric lines are closer than 400ms so captions stay readable on 9:16 vertical screens.
3. **Line-width budget** — checks character count per line (default max 48 chars) to prevent awkward three-line wraps.
4. **Duration envelope** — validates total song runtime against standard short-form and full-song MP4 export limits (up to 4 minutes).

## CLI Usage

```bash
node bin/lrc-cue-lint.mjs examples/sample.lrc
npm test
```

Once your lyrics and timestamps pass cleanly, upload your MP3/WAV track into the [AI lyric video maker](https://www.kavel.ai/video/lyric-video-generator) on [Kavel](https://www.kavel.ai/) to render an automatically beat-synced lyric video MP4.
