# AI handoff: realistic 3D athletes (branch `experimental/3d-upgrade`)

Iteration 10, 31 December 2026. A trial of the new look, not published. Published now: app 3.28 (code 49), site 65.
Base: site `main` 2b513b6 (app 3.24). The commit of this iteration is the newest one on the branch: `git log -1`.

## What works now
252 different movements of the app can be shown by the realistic man and the woman with hijab, 17 of them from clips in the GLB and all the others from `athlete/<who>-mv.bin`. The anatomical model stays the default for everybody who has not chosen. Movements on cable machines and similar moving equipment are still shown by the anatomical man.
- Rigged, animated, textured GLB files, played at the same clock as the anatomical man, so pause, slow, start and end work for both.
- Turn with a finger; two fingers bring the athlete nearer; front, side, back, angled view; replay; muscle colours on and off. The camera fits the room of the whole movement, so hands and feet stay in the picture.
- Red main, orange helping, yellow stabilising, painted on skin and on clothes. The screen says it is a teaching estimate and not a measurement.
- The athlete is also shown in the guided count and beside the camera picture in «صحّح حركتي بالكاميرا». The judging itself is the old code, unchanged.

## Changed in iteration 10: a simple schedule and the Arabic text (trial, NOT published)
The owner asked for: morning exercises always in the schedule, adding by hand as the base, the proposal as one small easy thing, an app that is not crowded, and better Arabic.
- One schedule. Home, challenge and the page `agenda` draw the same list (`P90WP.rows`, `li`, `inner`): basics of every day (morning exercises, breathing, Kegel, flexibility, walking), the challenge, own weekly sessions, in order of time. Two buttons: «+ أضف» and «كل الجدول».
- Page `addto`: this weekday or every day, then what; one touch adds, one touch takes out. «تعديل» in the day changes hour and minutes.
- «اقترح لي جدولاً»: one touch on one of four goals fills only empty days (`P90WP.propose`), keeps what the person added, drops what would make a bad week, can be undone.
- Home is lighter: programme cards open with «غيّر البرنامج»; countdown and less used tiles are folded (`P90UI.oth`, state is remembered while the app is open). Nothing removed.
- One word for it everywhere: «جدولي» (before: daily programme, my day, weekly timetable).
- Arabic: 4515 sentences and the short labels read one by one; corrections are pairs in `handoff/i18n/ar-fix.txt`, applied by `handoff/i18n/arfix.py` to hand-written files and by `build.sh` to generated ones. Also run with LanguageTool. Not checked by a human editor.
- A recording belongs to the exact sentence: `www/voice/alias.js` keeps 19 recordings whose sentence was corrected (`arfix.py --voice`).
- `www/lang.js` (`P90L.ara`) makes the counted word agree with its number in Arabic on every screen («21 حصة», «مرتين»). Test: `tests/count_words.py`.
- Fixed (iteration 9 only, never published): the search had taken the global name `P90FD` of the food table, so the food page lost it. The search is now `P90SR`.
- No storage key changed. `tests/week.py`, `tests/routine.py` follow the new screens.

## Changed in iteration 9: one look for the whole app (trial, NOT published)
The owner asked for a new look and easier navigation on every page, with nothing removed: same content, exercises, models, programmes, calculations, storage and camera. It stays on this branch until he agrees.
- `www/design.css`, loaded last: the design system (text 14/16/18/21/27, corners 20/14/pill, spacing 4-24, one red for the main action and the chosen item, touch size, both themes, right-to-left and left-to-right).
- `www/find.js` (`P90SR`): search over all sections, programmes, settings and exercises, four languages, small typing mistakes, filters for goal, level, muscle, equipment and physical quality.
- `www/agenda.js` (page `agenda`): day, week (microcycle), month and phases (since iteration 10 the day can also be changed here).
- `www/app.js`: every page remembers the page before it and the reading place (`BK`, `keep`), a visible back button on sections, sticky group chips in «المزيد». New storage key `p90-ux` holds only the last opened places.
- Exercise screen: the same buttons (`data-k` unchanged) in three groups with icons; «back» and «angled» now also for the anatomical model. Training screen: large number, colour for work, rest, warm-up.
- Long exercise lists: short cards, `.cxt` opens the explanation and the options.
- Found on the way and fixed: in three languages the arrow of folded cards lay on the text, and the mineral iron was translated as "Weights".
- Tests: `tests/agenda.py`, `tests/ux.py` (measures and photographs every page).
- `tests/same.py part OLD_URL NEW_URL` compares every page with the old version: nothing visible before is missing. What moved: «أضف إلى برنامجي اليومي» is now «إلى يومي» beside the title; «جرّبه وحده» and «قيّمه بالكاميرا» of long lists are under «الشرح والخيارات».
- Also fixed: the pause button of the sport timer (`play.js`) threw an error, also in 3.28.
- Fixed, also wrong in 3.28 (owner's phone): setting a reminder opened Android's «Alarms and reminders» with a grey switch, because the plugin asks for exact alarms by default and the manifest removes that permission. Reminders are now sent with `isExactNotification:false`; Android may ring some minutes late. Test: `tests/remind.py`. For exact times the manifest line must come back (needs a Gradle build).
- Measured on 111 pages (384 px): touch targets that are too small 12 -> 0, challenge library 19.6 -> 8.8 screens, plank 18.7 -> 8.3, balance 9.1 -> 4.2; no overflow, no cut button, no error.
- Checked: all 616 exercises open and move, camera, guided count, both athletes (16 parts), weekly timetable, pelvis, review cases, four languages. `guard 2` and one check of `more 1` fail on this slow test computer today, and fail the same way with 3.28.
- Trial APK: repacked from the Gradle build of 3.27 (GitHub Actions still refuse to start), version left at 3.28 (49). Not started on any phone or emulator.
- Open: a few older texts still have sizes outside the scale; the challenge plan tab and the new schedule show the same phases twice, on purpose, until the owner decides.

## Changed in iteration 8: the weekly timetable (published in 3.28, site 65)
The owner: a table for every day, with what stays (Kegel 21 days, Challenge 90) and what changes by a weekly programme, proposed by the app or made by hand from every programme, in doses of 10 to 20 minutes, with rest, flexibility, walking, slow increase, and advice when the week is badly made.
- New `www/week.js`, shown on the home page and in the challenge. How it works: "Weekly timetable" in `docs/ARCHITECTURE.md`. Test: `tests/week.py`.
- Review wanted: are the rules in `check()` sensible? Rest of 48 hours is given as advice, not as proof (Yang 2018 found the same progress on consecutive days).

- Kegel: hip, buttock and deep belly exercises in the 21 days and the 12 weeks, on the owner's wish ("not only squeeze and release"). See `docs/ARCHITECTURE.md`.

- Both packs from ChatGPT/Codex are in: Tahaddi-Pelvic as a page of the app (not as a separate HTML page, so back button, theme, language and offline work like everywhere else; all 30 cards, the safety questions, texts and links are unchanged) and Tahaddi-Movement (`movement.patch` as sent; the panel stands below the buttons; the row "review needed" is not shown to the trainee, the lists stay in `resolve(key).missing`).
- Coverage report checked against this branch: the same numbers (691 keys; correction missing for 400, easier 280, harder 219, goal 61, technique and error 36, main muscles 4, caution 2). Nothing was invented to fill them. All programming of the pelvis cards still needs a pelvic physiotherapist.

- Movement lab: 340 exercises more have a correction, made from the app's own mistake and cue (about 60 still have none), and six research notes with their limits. No post or video of the two Instagram accounts was watched, so nothing is attributed to them.

- Fixed before release: the week card used the names `data-wm` and `data-wd`, which belong to the man/woman cards and to the start of a class, and stole their taps. `tests/names.py` now watches such shared names.

- Fixed: «أدخل بياناتي» in the 90-day meal plan did nothing for a person without measurements (also in 3.27).

## ChatGPT/Codex review of `63b7914`: taken, with thanks
- All 14 errors were reproduced here first and all 14 fixes are in: 01 copy without a clipboard, 02 morning preview behind another page, 03 the woman lost after the pelvis page, 04 praise after a skipped session, 05 damaged timetable in a backup, 06 two walks shared one tick, 07 undo, 08 sessions that meet over midnight, 09 seventh session by moving, 10 count of studies, 11 session under 5 minutes, 12 clock change, 13 "saved" when it was not, 18 squeezing stays closed when the person says pelvic pain.
- One change to a patch: 10 had taken out the cue "push the floor away". It is back, beside the corrected numbers.
- Added after it: the copy buttons of coach, challenge and shopping list had the same fault as 01 (`nutri.js`, and `patch.py` for coach and train); the meal plan no longer says "added" when the phone could not save.
- The cases are now `tests/review.py` (1-23).
- Open: the Android 14 emulator itself (not the app: no ANR, no crash entry, the whole device goes away) died in 2 of 3 runs while athlete and skeleton were drawn together, the same with `63b7914` and with this version. The third run of each passed completely, and Android 16 passed every time. Software graphics there; to be watched on real phones.
- APK 3.28: GitHub Actions refused to start (billing or spending limit of the account), so it was not built by Gradle. It is the Gradle build of 3.27 with the web files of 3.28 and the version in the manifest, signed with the same test key (`handoff/tools/repack.py`, checked file by file with `repack_check.py`). Possible only because `android/` had not changed. Build it normally again once Actions runs; the emulator tests need it too, sparingly.
- Still open, from reading only: WebGL context lost while the app is hidden (`human.js`), to be tried on a real phone.

## Changed in iteration 7
- **ChatGPT/Codex APK audit taken**, with thanks: `P90AV.missing()` in `avatar.js` and `exv.js`. When only the movement file is blocked, the text no longer stays on "loading". Its test `movement.py` and `partial-load.cjs` pass here too.
- About "252 movements": the audit counts 253 distinct canonical definitions, 243 of them in the exercise player. The rule: one count for each different movement definition, names that point to the same movement count once. The two new Kegel poses below (`ksit`, `kstand`) are shown only by the anatomical man.
- Open point from the audit, accepted: the food score needs a separate set of photos that was not used for tuning. Not done yet.
- **A time for every part of the daily programme, and the phone's calendar** (`cal.js`, `CalendarPlugin.kt`). The app keeps its own local calendar "Tahaddi 90": a changed time changes it there. The website gives an `.ics` file and Google Calendar links. Test: `tests/cal.py`, and `phone/calendar.mjs` on the emulator.
- **Kegel after the guidelines** (NICE NG123, NIDDK, NHS Gloucestershire, Cochrane): long and quick squeezes in each of three sets, rest of 5 seconds or more, lying, sitting and standing, squeeze before a cough, calming an urge, light squeeze, strength test, a way without squeezing for pain, and a panel with the level of evidence. No older exercise was removed.
- Checked: all 22 athlete parts, older lanes, `all_open`, pages, languages, `cal.py`, `daily.py`, `k21.py` 0 problems; `buttons` only the five known false alarms. Android emulators, API 34 and 36: the calendar is made, a changed time arrives, unlinking removes it (permission was given beforehand by the test); 12 athlete sessions good on each. Not tested on a real phone.
- Correction: the older lanes, `all_open` and `buttons` had not run before 3.26 was published (the script waited for itself); they ran right after, on the same files. They found two things: no ready-made pictures for `ksit` and `kstand` on phones without 3D, and an older fault, the week strip losing a tick after "continue where you stopped". Both are repaired in site 64 and app 3.27 (code 48). `clock alive`, `guard 3` and `more 1` failed once under load and pass when run again (`clock alive` fails now and then on 3.25 too).
- Published on the owner's word as site 63 and app 3.26 (code 47).

## Changed in iteration 6: the food photo
The owner: "the analysis of the plates makes many mistakes". Measured, the model itself was the weak part, and many Arab dishes were not in its list.
- **New model**: SigLIP 2 B/16-224, picture half, 4-bit (Google, Apache 2.0, 63 MB like before) in place of CLIP B/32. `scripts/vendor.mjs` downloads one fixed version and checks its SHA-256. New file names (`food2.bin`, `labels2.*`), so an old cached half never meets a new one.
- **52 more foods** (147 in all; none removed): koshari, mansaf, mujaddara, kibbeh, manakish, lahmacun, kafteji, fricasse, makroudh, tagine, pastilla, kunafa, creamy pasta ... Average values per 100 g, typed in by hand, in line with their protein, carbohydrate and fat; not laboratory values of one recipe. Four languages.
- **Says when it is not sure**: under 60 % the app shows five dishes to choose from and counts nothing before the choice. When the first look is clear (80 %) the second is skipped.
- **Several foods on one plate**: what is seen clearly in the corners is offered right under the first dish.
- `food/labels.txt` + `food/build.py` make the label files.
- **Measured** on 433 photos (324 of Food-101, 109 Arab dishes labelled by hand), first answer right / in the first five. Old: 58 / 73 and 34 / 42. New: 89 / 98 and 84 / 100. Part of the gain is the longer list. When the app is sure (79 % of the photos) it was right in 97 %. The descriptions and limits were set while looking at these same photos, so expect somewhat less on new ones. The photos are not in the repository.
- Known: slower than before, because the model looks closer (about four times the work per look). The weight cannot be read from a photo; the person sets the amount. Lamb and chicken on rice, and stuffed vegetables and vine leaves, are still mixed up at times.
- Test: `tests/plate.py [url] [ar|en|fr|es]`.
- Checked: `plate.py` in four languages, pages, meals_labs, lang en/fr/es, first_lang 0 problems; `buttons` only the five known false alarms. Android emulators, API 34 and 36: a rendered plate is recognised inside the app (3.5 to 9 s on the emulator), 12 athlete openings good on each. Not timed or tested on a real phone.

## Changed in iteration 5
Two reports of the owner: "I press the women's programme and it is always the man", and "the pictures of nutrition and measurements do not fit".
- **Women's programme shows the woman** (`avatar.js` `follow()`): from the first press on the card, also after closing the app; home, day, plan list, exercise screen, workout screen and camera workout (`stage.js` `mate()`). Going back to the men's programme brings the man back. A choice made by hand in the exercise screen stays until the programme changes.
- **Every movement on the athletes**: `capture_all.py` and `capture_defs.py` read the movements of the running app, `moves.py` puts them on the bones and writes the `.bin` files (2.23 MB each, loaded with the athlete, optional: without them the 17 clips still work). Dumbbells, bars, bands, benches, chairs, walls and boards are drawn with the app's own models. Contact sheets of all movements were looked at for the woman, about three quarters of them for the man.
- **Codex studio clothing review taken**: both GLB files byte for byte, `fit4/`, the guards of the old build scripts and the softer colour borders. The light is still ours.
- **Cards**: nutrition, measurements and analysis had an exercise as picture. Now they have pictures rendered in Blender (`tools3d/art/cards.py`): a plate of food, a measuring tape round the waist (man or woman, after the programme), a chart. The avocado is from Khronos glTF-Sample-Assets, CC0; the rest is modelled in the script. The chart is a decoration, not data of the user.
- Test: `tests/women.py new|card|pages|hand|go|cam`.
- Known: shorts of the man spread like a skirt when the legs are wide apart; the woman's tunic is wide; phones that are too slow, or use the ready-made pictures, still get the anatomical man.
- Checked on desktop Chromium: validator 0 errors, partial load 6 of 6, `women.py` 6 parts, all 22 athlete parts and all older lanes 0 problems, `all_open` 0; `buttons` 0 and 4 keep their five known false alarms. Android emulators, API 34 and 36: 12 openings good on each, graphics memory given back, pictures looked at. Not tested on a real phone.

## Changed in iteration 4: Stage 2 of ChatGPT/Codex, with our light
Compared side by side on 14 poses, both athletes, colours on and off, same light.
- **Taken**: both GLB files and both `-nr.webp` of Stage 2, byte for byte. The back and shoulders of the man are smoother. The tunic of the woman is longer and straight, covers the hip and has no light side panels.
- **Not taken**: the Stage 2 light (strong fill, weak rim, faint shadow). It made the picture flat and the clothes grey, and the owner's reference is a dark studio with clear muscles. Now: hemisphere 1.0, main 2.75, rim 4.2, floor shadow .45, relief 1.55 for the man and 1.2 for the woman. The smaller shadow map (1024, radius 7) stays.
- **Added in the shader for the woman's clothes**: a light patch under the arm is held down, the black slit between tunic and trousers has the tone of the cloth, and yellow is weaker on cloth because the tunic looked brown.
- Sources in `tools3d/avatars/stage2/` (app repository). `build.py` still makes the iteration 3 mesh: running it again overwrites Stage 2.
- Still visible: a small pale edge under the arm, the tunic opening in the bridge and from the front in the squat, hard edges of some muscle colours, a zigzag seam on the forearm of the man, low knee in running.
- Tests on these files, desktop Chromium: validator 0 errors, all 22 athlete parts 0 problems, older lanes 0 problems. Two things to know: `all_open` showed 71 still pictures while six lanes ran together and 616 of 616 when run again with two; `viewer_matrix b` and `live_voice` failed only because the local copy lacked `vendor/pose` (not in git), on the old code too, and pass with it. `buttons` 0 and 4 keep their five known false alarms.
- Android emulators, API 34 and 36: 12 openings good on each, graphics memory given back, pictures looked at. Not tested on a real phone; the models have 11 to 22 % more triangles.

## Changed in iteration 3
The owner did not like the look of iteration 2 (flat, blurred colours) and gave a reference picture.
- **Texture layout** (`prep.py`): the body had been cut into thousands of scraps, the main cause of the blur. Now cut like clothes: front and back of trunk, arms, legs, hands, head.
- **Muscles with fibres** (new `anatomy.py`): the muscle model of the app is laid on the athlete slice by slice. It writes `<who>-id.png` (muscle number), `<who>-an.webp` (R fibres, G borders, B cloth) and `<who>-nr.webp` (relief). On cloth (his shorts, all her clothes) there is only a soft glow; no muscle shape is drawn on her.
- **Body of the man**: the swelling of chest, belly, back, arms and legs is taken from the same muscle model; fuller shoulders (`build.py`, `strong`). It is a stylised athletic body, not a scan.
- **Look**: near-black studio, ring on the floor, side lights, even skin tone, shorts above mid-thigh so that the thigh muscles are seen. Fists in walking and running; hanging arms bend backwards at the elbow.
- **Clothes of the woman**: looser tunic, no more tear at the hip.
- **Exercise screen**: two small grey figures, front and back, with the working muscles in red (found by comparing the picture with and without colours). The button now says «امرأة» (owner's wish).

### From the ChatGPT/Codex package
Taken: load requests with identity and 30 s limit, stale loads ignored, errors in drawing caught, soft contact shadow, warm main and cool rim light, and the test for quick changes of athlete (`race`). Not taken: its GLB files and drape step, because they were made on the bones and texture layout of iteration 1 and would undo the repairs of iteration 2; the ideas (looser clothes, sharper colours) were built again on the new layout. Thank you.

### Partial-load cleanup (patch by ChatGPT/Codex, applied unchanged)
When one of the four files of an athlete failed, or the user switched while loading, the files that had already arrived stayed in memory, and Draco could be closed while still decoding. `avatar.js` now owns each file until the athlete is ready and releases it on failure, change or timeout.
- `experimental/tests/partial-load.cjs`: 6 of 6 fail on the old file, 6 of 6 pass on the new one (run again here).
- `experimental/tests/partial_browser.py` (Chromium, each of the four files blocked in turn): the anatomical man goes on moving, no athlete context stays, the next try loads, no page errors.
- Run again after the patch: `race`, `fall`, `mem`, `cam`, `lang`, `guided`, `ui female 0` and `4`, `ui male 3`, `exv_ui`, `guard 0`: 0 problems. The other lanes were not repeated, because only the loader changed.
- Android emulators, API 34 and API 36, on this commit: 12 openings good on each, graphics memory given back, no crash of the app.
- Still open, as the patch says: requests under way are not aborted, and a GLB that never answers keeps its decoder.

## Changed in iteration 2
| Fault | Cause | Repair |
|---|---|---|
| Shoulders with hard edges, arms like a wrung cloth when raised | the whole turning of the arm (up to 118 degrees) sat in the shoulder joint | `rig.py`: eight helper bones (ShoulderMid, ArmRoll1, ArmRoll2, HipMid on each side), softer weights; collar bone follows the arm |
| Patches at the armpit and flank | folded triangles lay on top of each other in the UV layout | `prep.py` finds them and lays them out again |
| Forearms in the air in plank and side plank | elbow place was not used | `motion.py`: elbows on the floor under the shoulders |
| Hands in front of the shoulders in push-up, bird dog, climber | back of the athlete is shorter or longer than the app's man | `motion.py`: hands move with the shoulders, one place for the whole clip |
| Broken grey side panel, streaks inside the sleeves, plain inner arms, hands without nails | places hidden on the pictures | `bake.py`; the man's inner arms take light and shade from the picture with raised arms |
| Hands or feet outside the picture | fixed camera distance | `avatar.js` `room()` |
| No pinch zoom, no athlete in the guided count | not built | `exv.js`, `stage.js`, `ui.css` |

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
| `exv.js` | choice of who, four more buttons, legend, two fingers, one call before `Demo.draw` |
| `stage.js`, `ui.css` | the athlete in the guided count, on a light ground |
| `index.html` | one script tag |
| `lang/*.js` | the new words in English, French, Spanish |
| `athlete/` (new) | `male.glb`, `female.glb` (1.5 MB each), three maps for each, `three.js` 0.188 (only the parts used), Draco decoder. Loaded only when an athlete is chosen |
| `experimental/avatars/` (new) | everything that builds the GLB files |
| `experimental/tests/athlete.py` (new) | the test |

`anat.js`, `human.js` and `index.html` also differ from `main` in the `?v=` numbers.

## GLB files
Checked with the Khronos glTF validator: 0 errors.
| | triangles | bones | clips | size |
|---|---|---|---|---|
| male | 47,582 | 60 | 17 | 1.7 MB |
| female | 68,050 | 60 | 17 | 1.7 MB |

52 bones have Mixamo names (`mixamorig:*`), 8 are helper bones without children; the rest pose is an A-pose. Colour texture 2048 px WebP, roughness map, metallic 0. The normal map and the muscle maps are separate files beside the GLB (`avatar.js` `maps()`). The second texture coordinate holds the muscle number under each point: `floor(u*128)`, in the order of `ANA.H.ids`, 127 = none.

`P90AV.MAP` lists the poses that have a clip. The 17th clip, `idle`, is not used by the app.

## Fall back
1. No file, no module, or graphics lost: message, and the anatomical man goes on.
2. Slow (over 60 ms a picture, several times): lower size, no shadow. Still slow: anatomical man for the rest of the session.
3. A phone that already uses the ready-made pictures gets no choice of athlete.

## Tests
Chromium with software graphics, 360x780:
- `athlete.py`: `ui` (man and woman, all 16 movements: moves, pause, four views, colours, replay, finger, two fingers, nothing cut off at the edge), `lang` (three languages), `mem` (24 openings), `fall` (missing file, lost graphics, slow, very slow), `cam` (athlete beside the camera), `guided` (guided count with all three). `race` (quick change of athlete). All passed in iteration 3.
- Pictures of all 16 movements were looked at from the side or the front at three moments, not from every angle.
- Memory, 24 openings with both athletes: one extra WebGL context, no growth, given back after closing.
- All older test lanes of the app ran again on the final files of iteration 3: exercise screens (616 of 616 open), guided count, camera, programmes, food, Kegel, functional training, voice, four languages, all pages and buttons. Notes: `guided` (one jump exercise stood still in the test) and `buttons 10` failed once with four tests at the same time and passed when run again (`guided` twice, `buttons 10` once); `buttons` 0 and 4 report five known false alarms (the coach button «اسأل» with an empty question, and zoom and turn buttons that are already at that place).
- Android emulators, API 34 and API 36, with the app built from this branch: 12 openings (squat, push-up, walking, man and woman) all drew and moved, graphics memory was given back, the anatomical man goes on afterwards, no crash of the app. The emulator has no graphics card, so the athletes were forced there; without force the app rightly keeps the anatomical man. This says nothing about speed on a real phone.

Not tested: a real phone. The owner has a Samsung S26 Ultra. Speed there is not known.

## Known problems and next steps
1. Not checked on a physical Android phone. First thing to do.
2. Clothes follow the bones, there is no cloth simulation. The tunic stretches between arm and flank when the arm is raised high.
3. Muscle borders were carried over by computer from the BodyParts3D model, not drawn by an anatomist. Small faults can be seen near the armpit.
4. The skin under the longer shorts of the pictures is not on any picture: its colour is filled in from the skin around it. The look is still below the owner's reference, which is a still picture made by an AI, not a 3D model.
5. The rest of the library: more clips with `capture.py`, and equipment beyond one dumbbell.
6. Movement technique should be reviewed by a trainer or physiotherapist, rehabilitation exercises before all others.

## Run
    git clone -b experimental/3d-upgrade https://github.com/tahaddi-90/tahaddi-90.github.io && cd tahaddi-90.github.io
    python3 -m http.server 8130
    # open http://localhost:8130/ , open a goblet squat, choose «امرأة»
    python3 experimental/tests/athlete.py ui http://localhost:8130/ female 0     # parts 0 to 7; also: ui male 0, lang, mem, fall, cam, guided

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
