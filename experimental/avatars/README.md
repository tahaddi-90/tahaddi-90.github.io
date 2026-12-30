# Current review mesh

Use a full checkout containing d5d1a257b111e25c58eb57707669a9e6f66b6ac9. From the site root:

```sh
npm install --prefix experimental/avatars/fit4 --no-save --no-package-lock @gltf-transform/core@4.5.1 @gltf-transform/extensions@4.5.1 draco3dgltf@1.5.9 gltf-validator@2.0.0-dev.3.10
python experimental/avatars/fit4/rebuild.py ../new-fit
```

Tested with Python 3.12, NumPy 2.3.5, SciPy 1.17 and Pillow 13. The script reads pinned Stage 2 mesh data from Git, checks hashes and maps, rebuilds two GLBs and validates them in a temporary directory. It never installs them. Review any newer runtime changes before copying. This is a post-process on the integrated Stage 2 GLBs. Blender sources and the earlier scripts below predate this pass. The old pipeline is opt-in with TAHADDI_LEGACY_I3=1 in an isolated legacy checkout only. It can replace legacy www textures.

# Athletes from the pictures (man, woman with hijab)

`viewer/female.glb` and `viewer/male.glb` (1.8 MB each): one skinned mesh each, Mixamo bone names (`mixamorig:*`, 52 bones, plus 8 helper bones from rig.py), 17 clips, one 2048 px texture, Draco compression, WebP texture.

## Archive only • original iteration 3 build
1. `capture.py moves.json http://localhost:8130/` reads the exercises out of the running app.
2. `run.sh moves.json` makes both athletes, about one minute:
   - `parts.py` body and clothes fitted to the outline of the 4 views in `refs/`
   - `prep.py` (Blender) reduces and unwraps the mesh
   - `bake.py` projects the 4 pictures on the texture; shoes are painted without brand marks
   - `motion.py` puts the app's exercises on the Mixamo skeleton (planted feet and hands by inverse kinematics)
   - `head.py` puts the close-up heads (`refs/heads-and-arms.jpg`) on the 4-view pictures
   - `muscles.py` gives every point the number of the muscle under it, from the app's own anatomical man; stored in the second texture coordinates
   - `anatomy.py` lays the same man on the athlete slice by slice and writes the maps of muscles, fibres and relief to `www/athlete/`, and `skin2_*.png` with the shade of the muscles. `anatomy.py <who> ../../www -v` also writes a check picture to `out/`
   - `build.py` (Blender) armature, skin, actions, `out/*.blend` and `out/*.glb`
   - `compress.mjs` Draco compression (the `bpy` package from PyPI exports without it)

Needs Python with numpy, scipy, scikit-image, opencv, and Blender's `bpy`, plus the MakeHuman base mesh and MPFB data (`MHOBJ`, `MPFB` paths in `mh.py`).

## Mixamo files
The bones have Mixamo names, but the rest pose is the A-pose of the pictures. Upload `out/*.blend` exported as FBX to Mixamo, or retarget a Mixamo FBX in Blender. This path is not tested yet.

## Viewer
`viewer/index.html` with `athlete-viewer.js`; serve the folder over http.

    const v = new AthleteViewer(element, { base: './', who: 'female', exercise: 'squat', view: 'side' });
    v.play('lunge'); v.setWho('male'); v.view('back'); v.speed = .5; v.toggle(); v.replay(); v.dispose();

## Stage 2 (ChatGPT/Codex)
The GLB files in `www/athlete` are the output of `stage2/` on top of this build. Running `run.sh` again gives the mesh before Stage 2, so run `stage2/` after it (steps in the header of the Codex handoff, copied in `stage2/HANDOFF.md`).

## Known limits
- Face and fabric come from small pictures (a face is about 130 px wide), so a very near view is soft.
- The inner side of the upper arms and the flanks are hidden on the pictures: they have the tone of the skin or cloth beside them, without detail.
- Hands have one skin tone without nails. Cloth follows the bones, there is no cloth simulation.
- Not measured on a real phone.

## Licences
MakeHuman base mesh, targets and MPFB weights: CC0. three.js and Draco: MIT and Apache 2.0. Pictures: supplied by the owner, made with an AI image tool. Movements: the app's own.
