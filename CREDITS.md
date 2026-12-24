# 3D body
- `anat.bin`, `lite.bin`: BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International. Changed: fewer polygons, fuller muscles, scaled and bound to the app skeleton.
- `man.bin`, `manlo.bin`: skin of the MakeHuman base mesh (CC0), pulled onto the muscle surface above.
- `anat.js` draws both, `sci.js` holds muscle facts and exercise roles (qualitative, not EMG), `explore.js` holds the pages.
- `vendor/pose/`: MediaPipe Tasks Vision 0.10.14 and Pose Landmarker (full), © Google, Apache License 2.0. Runs on the device. `form.js` turns its body points into repetitions and checks.
