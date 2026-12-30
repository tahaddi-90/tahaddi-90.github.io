#!/bin/bash
if [ "${TAHADDI_LEGACY_I3:-}" != 1 ]; then
 echo "This generates legacy iteration 3 assets. Use fit4/rebuild.py NEW_DIRECTORY." >&2
 exit 2
fi
echo "Legacy iteration 3 requested. Keep its output separate from current assets." >&2
# Everything from the pictures to the GLB files: run.sh moves.json  (moves.json from capture.py). PY = Python with numpy, scipy, scikit-image, opencv; BL = Python with bpy, or "blender -b -P"
cd "$(dirname "$0")"; PY=${PY:-python3}; BL=${BL:-/tmp/bv/bin/python}
[ -f refs/heads-and-arms.jpg ] && $PY head.py
one() { $PY parts.py $1 | grep -v outline && $BL prep.py $1 2>&1 | grep -E "triangles|Error" && $PY rig.py $1 && $PY bake.py $1 && $PY muscles.py $1 ../../www/man.bin && $PY anatomy.py $1 ../../www && $PY motion.py $1 "$2" && $BL build.py $1 2>&1 | grep -E "glb MB|Error|line"; }
for w in ${WHO:-male female}; do one $w "$1" & done; wait; for w in ${WHO:-male female}; do node ${GLTF:-.}/compress.mjs $PWD/out/$w.glb $PWD/viewer/$w.glb; done
