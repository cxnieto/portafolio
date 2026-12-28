import onnx,numpy as np; from onnx import numpy_helper as H
m=onnx.load('/tmp/dream.onnx'); w={i.name:H.to_array(i) for i in m.graph.initializer}; names=[f"{b}.{k}" for b in("d1","d2","d3","mid","u3","u2","u1") for k in(0,2)]+["out"]; out=b""
for k,n in enumerate(names):
    a=w[n+".weight"]
    if k==0: a=np.concatenate([a,np.zeros((24,1,3,3),a.dtype)],1)
    a=a.transpose(0,2,3,1); out+=a.astype(np.float16).tobytes()+w[n+".bias"].astype(np.float16).tobytes(); print(n,a.shape)
open("dream.bin","wb").write(out); print(len(out))
