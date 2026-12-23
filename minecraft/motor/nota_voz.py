"""Nota de calidad de una voz (DNSMOS, sin conexion; pip install speechmos librosa onnxruntime). Iguala antes el volumen, porque la nota depende de el."""
import os,numpy as np,librosa,warnings,onnxruntime as ort,speechmos; warnings.filterwarnings('ignore'); D=os.path.dirname(speechmos.__file__); S=None
P=[np.poly1d([-0.08397278,1.22083953,0.0052439]),np.poly1d([-0.13166888,1.60915514,-0.39604546]),np.poly1d([-0.06766283,1.11546468,0.04602535])]
def nota(x,sr,paso=9): # -> filas [senal, fondo, total, natural], una por ventana de 9 s
    global S
    if S is None: o=ort.SessionOptions(); o.intra_op_num_threads=1; S=[ort.InferenceSession(D+f'/dnsmos_models/{m}.onnx',o) for m in('sig_bak_ovr','model_v8')]
    y=librosa.resample(x.astype(np.float32),orig_sr=sr,target_sr=16000); e=np.sqrt(np.convolve(y**2,np.ones(1600)/1600,'same')); y=np.clip(y/np.sqrt((y[e>e.max()*.06]**2).mean())*.09,-1,1); n=int(9.01*16000); R=[]
    if len(y)<n: y=np.tile(y,int(np.ceil(n/len(y))))[:n]
    for i in range(0,len(y)-n+1,int(paso*16000)):
        z=y[i:i+n].astype(np.float32); m=librosa.feature.melspectrogram(y=z[:-160],sr=16000,n_fft=321,hop_length=160,n_mels=120); m=((librosa.power_to_db(m,ref=np.max)+40)/40).T.astype(np.float32)[None]
        a=S[0].run(None,{'input_1':z[None]})[0][0]; R.append([f(v) for f,v in zip(P,a)]+[S[1].run(None,{'input_1':m})[0][0][0]])
    return np.array(R)
