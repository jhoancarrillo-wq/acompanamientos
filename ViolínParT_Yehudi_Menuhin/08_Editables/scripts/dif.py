import subprocess as s,numpy as np,sys
from concurrent.futures import ThreadPoolExecutor as X
S=dict(zip(range(1,10),(0,299,598,714,829,1035,1476,1704,2071)))
def f(k):
    b=s.run(['ffmpeg','-v','error','-threads','1','-i',f'cl/e{k}.mp4','-vf','scale=108:192:flags=area,format=gray','-f','rawvideo','-'],capture_output=True).stdout
    a=np.frombuffer(b,'uint8').reshape(-1,192,108).astype('float32');d=np.abs(np.diff(a,axis=0)).mean((1,2));m=np.array([np.median(d[max(0,i-6):i+7]) for i in range(len(d))]);z=[(round((S[k]+i+1)/30,2),round(float(d[i]),1),round(float(m[i]),1)) for i in range(len(d)) if d[i]>2.5*m[i]+1.2];return k,len(a),z,a[0],a[-1]
K=[int(x) for x in sys.argv[1:]]
with X(2) as x: R={r[0]:r for r in x.map(f,K)}
for k in K: print(k,R[k][1],'saltos',R[k][2],'empalme',round(float(np.abs(R[k-1][4]-R[k][3]).mean()),1) if k-1 in R else '')
