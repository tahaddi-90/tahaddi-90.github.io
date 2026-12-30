# Food descriptions -> labels2.bin, labels2.json, with the text half of SigLIP 2 (Google, Apache 2.0). build.py FOLDER
# FOLDER holds t224.onnx (onnx/text_model.onnx) and tok.json (tokenizer.json) of huggingface.co/onnx-community/siglip2-base-patch16-224-ONNX. pip install "tokenizers<0.23" onnxruntime numpy
import sys,json,os,numpy as np,onnxruntime as ort
from tokenizers import Tokenizer
D=os.path.dirname(os.path.abspath(__file__));tk=Tokenizer.from_file(sys.argv[1]+'/tok.json');s=ort.InferenceSession(sys.argv[1]+'/t224.onnx');own=[];E=[]
def ids(t):
    x=[i for i in tk.encode(t.lower()).ids if i!=2]
    if x[-1]!=1:x.append(1)
    return x[:64]+[0]*(64-len(x[:64]))
for l in open(D+'/labels.txt',encoding='utf-8').read().strip().split('\n'):
    n,ds=l.split('=')
    for d in ds.split('|'):
        r=s.run(['pooler_output'],{'input_ids':np.array([ids(t.format(d)) for t in (['a photo of {}.','{}','a plate of {}, a type of food.'] if n!='-' else ['a photo of {}.'])],np.int64)})[0];r/=np.linalg.norm(r,axis=1,keepdims=True);v=r.mean(0);E.append(v/np.linalg.norm(v));own.append(n)
np.array(E,np.float32).tofile(D+'/labels2.bin');json.dump({'size':224,'crop':0,'mean':[.5]*3,'std':[.5]*3,'scale':100,'own':own},open(D+'/labels2.json','w'),ensure_ascii=False,separators=(',',':'));print(len(own))
