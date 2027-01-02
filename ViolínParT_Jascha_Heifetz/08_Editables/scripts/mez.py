import numpy as np,soundfile as sf,subprocess as s
from scipy.signal import resample_poly
from snd import *
V={'1a':.05,'1b':3.0,'2a':9.2,'2b':13.0,'3a':17.5,'3b':22.8,'4a':28.1,'4b':33.0,'4c':36.75,'5a':41.9,'5b':48.6,'6a':51.9,'6b':58.0,'6c':61.25,'6d':64.05,'7a':68.1,'7b':71.6,'7c':74.15,'7d':76.5,'8a':82.95,'9a':88.45}
if __name__=="__main__":
    v=np.zeros(N)
    for k,t in V.items(): x,q=sf.read(f'tts/{k}.wav');x=resample_poly(x,SR,q);i=int(t*SR);v[i:i+len(x)]+=x
    v=hp(v,75);v=v+.38*lp(v,210)-.22*bp(v,2600,4200)+.10*hp(v,7000)
    e=np.sqrt(lp(v**2,9,1).clip(1e-12));v=v*np.minimum(1,(.10/e)**.45);v/=np.abs(v).max()*1.25
    V2=rev(v,.55,3000,.10,21)[:,:N];act=lambda f,g:np.clip(np.sqrt(lp((np.abs(v)>.02).astype(float),f,1).clip(0,1))*g,0,1)
    a1=act(2.2,1.25);a2=act(1.3,1.35)
    G={'papel':.34,'golpe':1.,'pluma':1.,'amb':1.,'sala':1.,'cielo':1.,'lluvia':1.};D={'papel':.25,'golpe':.3,'pluma':.35,'amb':.2,'sala':.3,'cielo':.25,'lluvia':.35}
    m=np.zeros((2,N));st={}
    for k,b in hacer().items(): st[k]=b*G[k]*(1-D[k]*a1);m+=st[k]
    def car(f): x,_=sf.read(f'mus/{f}_l.wav');return np.vstack([x,x])
    ave,men,lut=car('ave'),car('mend'),car('lutins')
    mus=np.zeros((2,N))
    def pon(a,v0,v1,src,fi,fo,g,wet=.12,d=1.8,obj=.075):
        n=int((v1-v0)*SR);t=np.arange(n)/SR;i=int(src*SR);x=a[:,i:i+n].copy();ee=np.sqrt(lp((x**2).mean(0),.5,1).clip(1e-9));x*=np.minimum(16,(obj/ee)**.75)*g*np.clip(t/fi,0,1)*np.clip((v1-v0-t)/fo,0,1)**1.3
        y=rev(x,d,3600,wet,31);i=int(v0*SR);q=min(y.shape[1],N-i);mus[:,i:i+q]+=y[:,:q]
    pon(ave,.10,8.0,70.55,.05,2.4,1.0,.22,2.4)        # la frase que se interrumpe: se va con el público
    pon(men,12.9,31.5,24.0,.12,2.2,.95,.14,1.9)       # Mendelssohn, 1922
    pon(lut,40.75,51.7,3.35,.04,1.0,1.0,.10,1.5)      # La ronda de los duendes, 1917
    pon(ave,51.9,56.35,20.3,.25,.05,1.05,.10,1.4)     # la cortan los aviones
    pon(ave,77.15,89.2,70.55,.15,2.2,1.22,.26,2.8)    # la misma frase, ahora entera
    pon(ave,88.9,97,244.6,.8,1.6,1.10,.28,3.0)        # final
    mus*=1-.57*a2;st['musica']=mus;mix=V2*.95+m+mus;t=np.arange(N)/SR;mix*=np.clip((97-t)/.5,0,1);pk=np.abs(mix).max();print('pico',pk);mix/=max(1,pk/.95)
    for f,x in(('mezcla',mix),('solo_voz',V2),('sin_voz',m+mus),('solo_musica',mus)): sf.write(f'{f}.wav',x.T.astype('float32'),SR)
    L=lambda x,k:20*np.log10(np.sqrt((x[:,k*SR:(k+2)*SR]**2).mean())+1e-6)
    print('voz/música/sfx:',' '.join(f'{k}:{L(V2,k):.0f}/{L(mus,k):.0f}/{L(m,k):.0f}' for k in range(0,97,2)))
    K=sorted(V.items(),key=lambda z:z[1]);I=[(k,sf.info(f'tts/{k}.wav').duration,t) for k,t in K];print('solapes',[(I[i][0],round(I[i][2]+I[i][1]-.25-I[i+1][2]-.25,2)) for i in range(len(I)-1) if I[i][2]+I[i][1]-.25>I[i+1][2]+.25])
