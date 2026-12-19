# Orbit — Cinema Portfolio

A standalone cinematic portfolio template. Original concept and portfolio design by **Made of Next**. This public edition uses fictional projects and original geometric animation so you can study the interaction without the original personal footage.

[GitHub repository](https://github.com/sekharprabhavelpula2415-afk/cinema-portfolio) · [Instructions for AI agents](AGENTS.md) · [Media generator](demo_media.py)

## Start here

Choose **Code → Download ZIP** on GitHub and extract it, or clone this standalone project.

```sh
git clone https://github.com/sekharprabhavelpula2415-afk/cinema-portfolio.git
cd cinema-portfolio
```

Open `index.html` in a modern browser. Select **Play intro** to see the film, or **Explore work** to go straight to the gallery. The silver title works offline. To see its moving highlight, run `python -m http.server 8000 --bind 127.0.0.1` from the project folder and open localhost on port 8000.

## Make it your own

Give your coding agent the repository above and this brief.

> Read AGENTS.md and the media checklist. Ask me for my name, projects and approved visual references. Generate original media for my portfolio, replace the sample wordmark and closing title, and match the timing to my film. Test desktop and phone playback. Keep the Made of Next design credit in the documentation.

## 1. How the experience works

The central decision was to let the film lead into work without forcing everyone to watch. Five sections share one document. The header and browser history switch between them. Only the active section is visible.

| Destination | What the visitor sees | What drives it |
| --- | --- | --- |
| Home | A moving background, large wordmark and two entry points | A muted loop, a poster for slow connections, layered shading, a canvas and subtle pointer tracking |
| Film | The reel, then the closing title | A normal HTML video is the master clock. Playback, seeking and a separate title layer stay synchronized |
| Work | A flight between moving panels into six selectable covers | CSS perspective, video surfaces and a rotating carousel |
| About | An image and short introduction | Responsive image masking and HTML copy |
| Approach | Seven expandable process notes | Native details and summary controls with a looping process clip |

This is static HTML, CSS and JavaScript. There is no backend, API key, cloud account, analytics script, external player or runtime media generator. All display assets are local. Video decoding and the browser compositor do most of the work.

## 2. How the original film was built

The original production used a reference to plan the pacing, then prepared personalized stills and short generated video variations. The footage was edited before delivery. Early cuts establish the person and their work. The camera then moves between surfaces showing video and pulls back until the walls resolve into letterforms.

For the original title passage, a distance field encoded how far each point was from a letter edge. The renderer traced camera rays into the cutouts, sampled moving footage on the inner walls and shaded the metal faces. That expensive passage was encoded into the film so a visitor could play it on a phone. The website only has to run the player and composite the last title.

The original footage, identity artwork, soundtrack and production-specific offline renderer are excluded here. This package provides the complete runnable public website and a different reproducible sample film. The demonstration uses animated mathematical curves in place of personal scenes. It does not recreate the original film or require a text-to-video service.

## 3. Rebuild the media

Use the following shot plan for your own version. Use images of yourself or subjects you have permission to depict. Generate your own clips and project art. Write down a consistent wardrobe, lighting direction, location and lens before rendering variations. Keep one main action per shot. Compare the end of each shot with the beginning of the next.

| Time in seconds | Production cue |
| --- | --- |
| 0–6 | Open on a detail that identifies the creator. Let a foreground shape wipe into the next shot. |
| 6–15 | Cut through a sketch, a project and its finished use. Match movement across the cuts. |
| 15–20.35 | Move closer until one picture fills the frame. Introduce a second panel at an angle. |
| 20.35–27.25 | Pull out through the panels. Show video on the side walls and resolve the title silhouette. |
| 27.25–29.11 | Dissolve into the separate high-resolution title. Keep the background and letter positions aligned. |
| 29.11–36.5 | Let the camera settle and hold long enough to read. The ended event opens Work. |

This is an editing guide. The bundled silent demo cycles through six generated studies at 4.5-second intervals and dissolves to red starting at 25 seconds. To regenerate it, run `demo_media.py` in an empty output directory using Python 3, NumPy, OpenCV and FFmpeg with libx264 available on PATH. It writes demo media under fixed filenames, so keep it away from custom assets. Each curve is an ellipse rotated through a changing phase and scaled by depth. Fifty curves form one figure. The loops complete one turn in four seconds.

For a personal version, export H.264 MP4 with 4:2:0 pixels and fast start. Add an AAC track to the main film if you have cleared audio. Keep the ambient loops muted. Do not put important information only in the soundtrack. Add a captions track for spoken narration.

## 4. Closing title and depth

The supplied edit is 720 × 400 with a 720 × 292 active picture and 54 pixels of black above and below. The positioning code measures the displayed video, accounts for letterboxing and fits the title inside the active picture. To work at higher resolution, keep these proportions or update the geometry. The overlay improves text sharpness independently of the underlying video resolution.

The keyframes in `main.js` store time followed by top-left, top-right, bottom-right and bottom-left corner coordinates of the left plaque in a 360 × 200 reference frame. The plaque occupies about 49% of the full title width. Linear interpolation finds its corners between keyframes. A projective matrix maps the flat plate into the shot. This is why the corners stay in perspective during the pullback. A smooth opacity ramp blends the layers. A masked gradient provides the moving reflection.

To change the name, edit the two text nodes in `title.svg`. The first is a cutout in a mask. Preserve the 4416 × 1056 viewBox, 48-unit margins and 4320 × 960 inner plate. Change the home wordmark in `lockup.svg` as well. If your movie already contains lettering, render that lettering with the same name or remove it before export. A mismatch will show through during the dissolve.

The title follows video presentation timestamps through requestVideoFrameCallback, with an animation-frame fallback. ResizeObserver recomputes dimensions on rotation and fullscreen changes. If the film duration changes, update the displayed runtime, seek maximum, frame keys, fade start and duration, final time clamp and reflection timing together. Native video-only fullscreen on some phones may omit DOM overlays. Bake a matching title into the film if that path is important.

## 5. Navigation and performance

The work entrance moves a camera-like track from deep negative Z to the screen over 2.4 seconds. Four side videos sit on two depth planes. The central cover is bright and flat. Neighboring covers rotate 52 degrees and dim. More distant covers become inert. The index wraps at either end.

Use the arrows, wheel, a horizontal swipe or the progress dots. Escape takes Film to Work and other views to Home. Navigation state uses URL fragments. Leaving Film replaces its history entry so the Back button does not immediately replay it. Ambient clips stop when hidden. The motion toggle and reduced-motion preference limit decorative motion. The intro remains a deliberate action.

## 6. Source and replacement map

| Files | Replace or edit |
| --- | --- |
| index.html | Page metadata, headings, navigation, about copy, buttons, runtime and accessible labels |
| style.css | Font, color, spacing, portrait and landscape rules, transitions, panels and reflections |
| main.js | Project data, process chapters, routes, video controls, pointer events, particles and title alignment |
| lockup.svg, title.svg | Home logo and closing artwork |
| eyes.jpg, gaze.mp4 | Matching opening poster and loop |
| film.mp4 | Your complete edit, including the desired sound |
| portrait.jpg, sketch.mp4 | About artwork and process footage |
| wall0.mp4 through wall3.mp4 | Four independent side-panel loops |
| orbit, signal, drift, arc, pulse and tide WebP files | Six gallery covers. Their filenames must match the project slugs in main.js |
| demo_media.py | Optional procedural footage and cover generator |
| barlow-condensed-extra-bold.woff2, barlow-license.txt | Local font and its license. Retain the license when redistributing the font |
| AGENTS.md | Instructions to give a coding agent together with this project |

The demo advances to the next study when the central cover is activated. To open case studies instead, add a destination to each project, change the central action and update its accessible label. Use only destinations you control or have verified. Treat the content arrays as trusted local code, never as unvalidated visitor input.

## 7. Test and publish

- Test Play, Pause, Skip, mute with your audio, seeking in both directions, fullscreen and the automatic handoff to Work.
- Inspect the last title on a high-density screen. Look for duplicate edges during the dissolve. Verify every image, loop and title after rotating a phone.
- Test keyboard navigation, reduced motion, wheel and touch. Check that no essential content depends on animation or audio.
- In the browser network panel, check for missing assets or unexpected outside requests. Replace demo text and media with material cleared for your intended use.
- Deploy only the site files to a static host from your own account. Exclude the Git bundle, repository metadata, scripts, documentation, local settings and credentials. Keep the font license. No dependency install or build command is required.
- Before sharing a fork, inspect the entire Git history, file metadata and links. A branch in an existing private project does not provide repository isolation.
