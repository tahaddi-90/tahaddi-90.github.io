# AI handoff: realistic 3D athletes (branch `experimental/3d-upgrade`)

Iteration 1, 30 December 2026. `main` and the published site and app are unchanged.
Base: site `main` 2b513b6 (app 3.24). The commit of this iteration is the newest one on the branch: `git log -1`.

## What works now
In the exercise screen («شاهد وصحّح حركتك») of squat, push-up and walking there is a choice: anatomical model (default, unchanged), realistic man, woman with hijab. The choice is remembered (`localStorage['p90-avatar']`; `p90-data` is not touched).
- Rigged, animated, textured GLB files, played at the same clock as the anatomical man, so pause, slow, start and end work for both.
- Turn with a finger; front, side, back, angled view; replay; muscle colours on and off. There is no pinch zoom yet.
- Red main, orange helping, yellow stabilising, painted on skin and on clothes. The screen says it is a teaching estimate and not a measurement.
- The athlete also stands beside the camera picture in «صحّح حركتي بالكاميرا». The judging itself is the old code, unchanged.

## Architecture as found
- No framework, no server. Plain scripts, own WebGL1 renderer. `human.js` (`Demo.draw`: poses as joint positions, inverse kinematics, equipment) calls `anat.js` (`ANA.body`: muscles and skin). One hidden WebGL canvas is copied to about 98 visible 2D canvases.
- `man.bin` (150,203 points) and `manlo.bin`: the man, from the MakeHuman base mesh. `anat.bin`, `lite.bin`: muscles and bones, from BodyParts3D. `human.bin`: the older simple body, used only until those are loaded.
- `sci.js`: muscle roles for each exercise. `form.js`, `mv.js`: camera judging with MediaPipe on the device. `exv.js`: the exercise screen. `guard.js`: watcher, error codes E01 to E05, own clock when the browser stops calling for pictures.

## E04, frozen walking, blank canvases, allocations
Honest state: these were worked on in 3.21 to 3.23, before this branch. The records are in the app repository (`docs/EXERCISE-VIEWER.md`).
- Root cause of the last report from the phone (E02, screen 0x0): a CSS rule of the page «المزيد» hid the exercise screen. Repaired in 3.23.
- E04 of 3.21 was reproduced by stopping `requestAnimationFrame`; since 3.22 `guard.js` calls with its own clock. Why it stopped on that phone is not known.
- Measured on this branch, 40 openings in Chromium at 3x: 98 canvases, 17 to 22 MB, one WebGL context, 50 MB JavaScript memory, no growth. So there was no leak to repair here, and nothing was changed.
- New code keeps to the same rules: at most one extra WebGL context, given back 15 s after closing.

## Files changed
| File | Why |
|---|---|
| `avatar.js` (new) | loads and draws an athlete on a hidden canvas, muscle colours, dumbbell, speed watch, fall back |
| `exv.js` | choice of who, four more buttons, legend, one call before `Demo.draw` |
| `index.html` | one script tag |
| `lang/*.js` | the new words in English, French, Spanish |
| `athlete/` (new) | `male.glb`, `female.glb` (1.4 MB each), `three.js` 0.188 (only the parts used), Draco decoder. Loaded only when an athlete is chosen |
| `experimental/avatars/` (new) | everything that builds the GLB files |
| `experimental/tests/athlete.py` (new) | the test |

`anat.js`, `human.js` and `index.html` also differ from `main` in the `?v=` numbers.

## GLB files
Checked with the Khronos glTF validator: 0 errors.
| | triangles | bones | clips | size |
|---|---|---|---|---|
| male | 38,696 | 52 | 17 | 1.4 MB |
| female | 61,059 | 52 | 17 | 1.4 MB |

Bones have Mixamo names (`mixamorig:*`), the rest pose is an A-pose. Colour texture 2048 px WebP. Roughness and metallic are single values: there are no normal or roughness maps yet. The second texture coordinate holds the muscle number under each point: `floor(u*128)`, in the order of `ANA.H.ids`, 127 = none.

`P90AV.MAP` lists the three exercises switched on. `P90AV.READY` lists 13 more that have a clip but wait for a check from all sides. All other exercises use the anatomical man.

## Fall back
1. No file, no module, or graphics lost: message, and the anatomical man goes on.
2. Slow (over 60 ms a picture, several times): lower size, no shadow. Still slow: anatomical man for the rest of the session.
3. A phone that already uses the ready-made pictures gets no choice of athlete.

## Tests
Chromium with software graphics, 360x780:
- `athlete.py`: `ui` (man and woman, three exercises: moves, pause, four views, colours, replay, finger), `lang` (three languages), `mem` (24 openings), `fall` (missing file, lost graphics, slow, very slow), `cam` (athlete beside the camera). All passed.
- Memory, 24 openings with both athletes: 42 MB JavaScript, one extra WebGL context, no growth, given back after closing.
- All older test lanes of the app ran on this branch: exercise screens, guided count, camera, programmes, food, Kegel, functional training, voice, four languages, all pages and buttons. They passed, with these notes: `clock alive`, `guard 2` and `buttons 10` failed once with four tests at the same time and passed when run again; `buttons` 0 and 4 report five known false alarms (the coach button «اسأل» with an empty question, and zoom and turn buttons that are already at that place).
- Android WebView: running, see the next commit.


Not tested: a real phone. The owner has a Samsung S26 Ultra. Speed there is not known.

## Known problems and next steps
1. Not checked on a physical Android phone. First thing to do.
2. Inside of the upper arms and flanks: tone only, no detail, because the pictures do not show them.
3. Hands: one tone, no nails. Clothes follow the bones, no cloth simulation.
4. The hem of the tunic and the grey side panel look stretched in the push-up.
5. Edges of muscle colours are as fine as the mesh (about 1 cm).
6. The guided count («ابدأ مع العدّ الموجّه») still shows the anatomical man.
7. Pinch zoom, step-by-step view, normal maps, the 13 waiting clips, then the rest of the library. Equipment beyond one dumbbell.
8. Movement technique should be reviewed by a trainer or physiotherapist, rehabilitation exercises before all others.

## Run
    git clone -b experimental/3d-upgrade https://github.com/tahaddi-90/tahaddi-90.github.io && cd tahaddi-90.github.io
    python3 -m http.server 8130
    # open http://localhost:8130/ , open squat, choose «امرأة بالحجاب»
    python3 experimental/tests/athlete.py ui http://localhost:8130/ female     # also: ui male, lang, mem, fall, cam

Build the GLB files: `experimental/avatars/README.md`. Needs the MakeHuman base mesh and MPFB data (free downloads, not in this branch) and `man.bin`.

For the app: the same files go into `www/` of the Android project. Several files in `www/` there are generated; `avatar.js` and `exv.js` are written by hand.

## Licences
| Part | Licence |
|---|---|
| Base mesh, shape targets, weights: MakeHuman and MPFB data | CC0 |
| three.js 0.188 | MIT (`athlete/three-LICENSE.txt`) |
| Draco decoder | Apache 2.0 |
| Movements, muscle roles, build scripts | this project |
| Muscle regions, taken from the app's model, which is based on BodyParts3D | CC BY 4.0, © The Database Center for Life Science |
| Pictures of the two people | made by the owner in Google Flow. The owner should confirm that the terms of that account allow commercial use |

## Rules of the owner
Delete no exercise, programme, language or user data. Keep the anatomical man. Modest clothes in every movement. No brand marks. No invented results: say what was not tested. Nothing goes to `main` without the owner's approval.
