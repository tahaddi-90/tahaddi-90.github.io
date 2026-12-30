"""Run with python experimental/avatars/fit4/rebuild.py NEW_DIRECTORY."""
from pathlib import Path
import tempfile, subprocess as sp, sys, hashlib, shutil
here=Path(__file__).resolve().parent
root=here.parents[2]
revision='d5d1a257b111e25c58eb57707669a9e6f66b6ac9'
expected={'male':'f7200f286116bd98408e93c3b663581871dfc042f3e0b9995c70bb63f9d0af26',
          'female':'ac2300e953a2272fed56ba39795cc0c2532816d28420586c7d0670ac93ac4412'}
if len(sys.argv)!=2:raise SystemExit(__doc__)
out=Path(sys.argv[1]).resolve()
if out.exists():raise SystemExit('Use a new directory. Existing files are never replaced.')
with tempfile.TemporaryDirectory() as tmp:
 work=Path(tmp)
 for name in ['base/athlete','output/athlete']:(work/name).mkdir(parents=True)
 for s,digest in expected.items():
  for suffix in ['.glb','-an.webp','-id.png','-nr.webp']:
   path='athlete/'+s+suffix
   blob=sp.check_output(['git','show',revision+':'+path],cwd=root)
   if suffix=='.glb' and hashlib.sha256(blob).hexdigest()!=digest:raise SystemExit('Wrong parent geometry')
   (work/'base'/path).write_bytes(blob)
   if suffix!='.glb' and (root/path).read_bytes()!=blob:raise SystemExit('Maps changed. Review and rebase before rebuilding.')
 def run(*args):sp.run(args,check=True,cwd=work)
 run('node',here/'mesh.mjs','extract','base/athlete')
 run(sys.executable,here/'fit.py')
 run('node',here/'mesh.mjs','pack','base/athlete','output/athlete')
 run('node',here/'check.mjs')
 shutil.copytree(work/'output'/'athlete',out)
