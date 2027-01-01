import numpy as np,subprocess as s
from sfx import SR,N,rev,lp
def musica():
    a=np.frombuffer(s.run(['ffmpeg','-v','error','-i','mus/parlow.mp3','-af','adeclick,highpass=f=85,lowpass=f=5600,afftdn=nr=11:nf=-42:tn=1,equalizer=f=2900:t=q:w=1.2:g=-2.5,equalizer=f=330:t=q:w=1:g=1.5','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,'float32').astype(float)
    o=np.zeros((2,N))
    def pon(v0,v1,src,fi,fo,wet,d,g,freno=None):
        n=int((v1-v0)*SR);t=np.arange(n)/SR;p=src*SR+np.arange(n,dtype=float)
        if freno: # gramófono que pierde velocidad
            f=(freno-v0);vel=np.clip(1-np.clip((t-f)/(v1-v0-f),0,1)**1.5,0,1);p=src*SR+np.cumsum(vel)
        x=np.interp(p,np.arange(len(a)),a)*g*np.clip(t/fi,0,1)*np.clip((v1-v0-t)/fo,0,1)**1.3
        y=rev(x,d,3200,wet,31);i=int(v0*SR);m=min(y.shape[1],N-i);o[:,i:i+m]+=y[:,:m]
    pon(0,26.3,2.3,.25,1.6,.22,1.6,1.0)
    pon(28.5,39.0,27.7,.5,.5,.30,2.0,.95,freno=37.2)
    pon(49.3,61.5,160.0,1.6,1.3,.38,2.6,1.05)
    pon(60.3,70,250.3,1.0,.9,.34,2.6,1.5)
    return o
