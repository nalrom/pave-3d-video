# Tio do Pavê - 3D House Style Video

Vertical 9:16 (1080x1920) animated story video in the "house style":
- 3D flat-color worlds with ink outlines (#351f22)
- 2D characters standing in 3D space (visible necks, connected bodies)
- Camera never stops moving (cubic-bezier easing)
- Procedural models, no external assets

## Story
Tio do Pavê expects his classic Christmas joke ("é pavê ou pra comer?") but Tia makes a **torta** instead. The kitchen wilts, the torta grows into a 3-tier monument, Tio returns and asks "Qual doce você fez?" → "Torta." → "Não tem pavê?" → "Não." → Tio tilts head → **Torta SNAPs into a perfect geometric REta (straight line)** → Tio shouts: **"Mas é torta ou reta?!"** → Cut to black.

## Structure (Skill Beats)
| Beat | Shots | Time |
|------|-------|------|
| Hook | 1 | 0-3s |
| But | 2 | 3-8s |
| Then | 3-4 | 8-15s |
| You see | 5-6 | 15-25s |
| So | 7-8 | 25-34s |
| Payoff | 9 | 34-45s |

## Quick Start

```bash
# Install dependencies
npm install

# Preview in browser (port 3000)
npm run preview

# Render still frame (for checking)
npm run render:still

# Full render (requires Chromium)
npm run render
```

## GitHub Actions Render (Recommended)

Push to GitHub and the workflow `.github/workflows/remotion.yml` will:
1. Install Node + Chromium
2. Render silent video at 1080x1920 @ 30fps
3. Combine with `public/voiceover.mp3`
4. Upload `final.mp4` as artifact

### To trigger:
1. Create repo: `gh repo create pave-3d-video --public --push --source=.`
2. Or push manually: `git push origin main`
3. Go to Actions tab → "Render Remotion Video" → Run workflow

## Project Structure

```
src/
├── index.tsx              # Composition entry (1080x1920, 1350 frames)
├── Root.tsx               # Shot orchestration, camera, scene graph
├── audio/
│   └── useVoiceover.ts    # Audio sync hook
├── components/
│   ├── CameraRig.tsx      # Cubic-bezier camera moves per shot
│   ├── Kitchen3D.tsx      # Procedural kitchen (wilts on cue)
│   ├── CakeMonument.tsx   # 3-tier cake → morphs to straight line
│   ├── Characters2D.tsx   # Tio/Tia 2D-in-3D (visible necks)
│   ├── VaporText.tsx      # "PAVÊ" steam that dissolves
│   └── InkOutlinePost.tsx # Post-process ink outline (#351f22)
├── models/
│   ├── kitchen.ts         # Low-poly kitchen geometry
│   └── cake.ts            # Cake + reta geometries
└── shaders/
    └── toonShader.ts      # 3-tone toon material
```

## Style Constants
- **Ink color**: `#351f22` (2px outline)
- **Palette**: Cream `#F5E6D3`, Terracotta `#C66B4D`, Sage `#8A9A8A`, Dark wood `#5D4037`
- **Camera easing**: `cubic-bezier(0.25, 0.46, 0.45, 0.94)`
- **Resolution**: 1080×1920 (9:16)
- **Duration**: 45s (1350 frames @ 30fps)
- **Voiceover**: ~135 words, 42s @ 190 wpm

## Voiceover Generation (Edge TTS)

```bash
pip install edge-tts

# Narrator (Antonio)
edge-tts --voice pt-BR-AntonioNeural --text "Todo Natal o tio do pavê..." --write-media narrador.mp3

# Tia (Thalita)
edge-tts --voice pt-BR-ThalitaNeural --text "Qual doce você fez?" --write-media tia_1.mp3

# Tio (Antonio, lower pitch)
edge-tts --voice pt-BR-AntonioNeural --rate=-10% --pitch=-5Hz --text "Torta." --write-media tio_1.mp3

# Concatenate
cat narrador.mp3 tia_1.mp3 tio_1.mp3 ... > public/voiceover.mp3
```

## Output Verification

```bash
ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,duration -of csv=p=0 out/final.mp4
# Should output: 1080,1920,30/1,45.xxx

ffprobe -v error -select_streams a:0 -show_entries stream=codec_name,sample_rate,channels -of csv=p=0 out/final.mp4
# Should output: aac,44100,stereo
```

## Known Limits
- Models are procedural (no GLTF/import)
- Ink outline uses mesh expansion fallback (not true post-process)
- Requires Chromium for render (GitHub Actions provides this)
- Ground-floor openings of lifted facades may render as black patches (known three.js/Remotion issue)
