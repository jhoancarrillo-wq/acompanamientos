import numpy as np,soundfile as sf,subprocess as s
from scipy.signal import resample_poly
from snd import *
V={'1a':.05,'1b':2.6,'1c':4.75,'1d':8.45,'2a':11.9,'2b':14.7,'2c':18.05,'3a':23.5,'3b':27.0,'3c':30.55,'4a':36.05,'4b':40.5,'4c':46.25,'5a':50.25,'5b':52.05,'5c':56.55,'6a':59.65,'6b':63.55,'6c':68.85,'6d':71.1,'7a':75.15,'7b':76.5,'7c':78.8,'7d':81.0,'7e':82.65,'8a':84.9,'8b':85.8,'8c':88.65,'9a':92.3,'9b':93.7}
if __name__=="__main__":
    v=np.zeros(N)
    for k,t in V.items(): x,q=sf.read(f'tts2/{k}.wav');x=resample_poly(x,SR,q);i=int(t*SR);v[i:i+len(x)]+=x
    v=hp(v,75);v=v+.38*lp(v,210)-.22*bp(v,2600,4200)+.10*hp(v,7000)
    e=np.sqrt(lp(v**2,9,1).clip(1e-12));v=v*np.minimum(1,(.10/e)**.45);v/=np.abs(v).max()*1.25
    V2=rev(v,.55,3000,.10,21)[:,:N];act=lambda f,g:np.clip(np.sqrt(lp((np.abs(v)>.02).astype(float),f,1).clip(0,1))*g,0,1)
    a1=act(2.2,1.25);a2=act(1.3,1.35)
    G={'papel':.34,'golpe':1.,'pluma':1.,'amb':1.,'sala':1.};D={'papel':.25,'golpe':.3,'pluma':.35,'amb':.2,'sala':.3}
    m=np.zeros((2,N));st={}
    for k,b in hacer().items(): st[k]=b*G[k]*(1-D[k]*a1);m+=st[k]
    def car(f): return np.frombuffer(s.run(['ffmpeg','-v','error','-i',f'mus/{f}.ogg','-af','highpass=f=45','-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,'float32').reshape(-1,2).T.astype(float)
    ad,al=car('ad1'),car('al1')
    mus=np.zeros((2,N))
    def pon(a,v0,v1,src,fi,fo,g,wet=.12,d=1.8,obj=.075):
        n=int((v1-v0)*SR);t=np.arange(n)/SR;i=int(src*SR);x=a[:,i:i+n].copy();ee=np.sqrt(lp((x**2).mean(0),.5,1).clip(1e-9));x*=np.minimum(9,(obj/ee)**.6)*g*np.clip(t/fi,0,1)*np.clip((v1-v0-t)/fo,0,1)**1.3
        y=rev(x,d,3600,wet,31);i=int(v0*SR);q=min(y.shape[1],N-i);mus[:,i:i+q]+=y[:,:q]
    pon(ad,.20,10.3,.80,.04,.5,1.0,.22,2.4)          # Adagio: se va con el violín
    pon(al,11.85,22.7,.85,.06,.16,.95)               # Alemanda: Varsovia; la corta la guerra
    pon(al,30.6,35.9,31.9,.5,.8,.95,.20,2.0)         # para los soldados
    pon(ad,36.0,50.2,20.7,.8,1.1,.85)                # la misión
    pon(al,50.3,59.1,67.7,.25,.9,1.0)                # México
    pon(ad,59.4,73.9,.80,.05,.9,1.10,.24,2.4)        # Bach en el hotel
    pon(al,74.6,84.05,93.3,.3,.9,1.05,.20,2.2)       # los violines
    pon(ad,89.27,98,250.25,.35,1.3,1.10,.26,2.8)     # vibran las cuerdas; cadencia final
    tt=np.arange(N)/SR;q=np.ones(N)
    for t0 in(79.45,81.6,83.2): q*=1-.30*np.clip((tt-t0)/.5,0,1)*(tt<87)
    mus*=q
    mus*=1-.57*a2;st['musica']=mus;mix=V2*.95+m+mus;t=np.arange(N)/SR;mix*=np.clip((98-t)/.5,0,1);pk=np.abs(mix).max();print('pico',pk);mix/=max(1,pk/.95)
    for f,x in(('mezcla',mix),('solo_voz',V2),('sin_voz',m+mus),('solo_musica',mus)): sf.write(f'{f}.wav',x.T.astype('float32'),SR)
    L=lambda x,k:20*np.log10(np.sqrt((x[:,k*SR:(k+2)*SR]**2).mean())+1e-6)
    print('voz/música/sfx:',' '.join(f'{k}:{L(V2,k):.0f}/{L(mus,k):.0f}/{L(m,k):.0f}' for k in range(0,98,2)))
    K=sorted(V.items(),key=lambda z:z[1]);I=[(k,sf.info(f'tts2/{k}.wav').duration,t) for k,t in K];print('solapes',[(I[i][0],round(I[i][2]+I[i][1]-.25-I[i+1][2]-.25,2)) for i in range(len(I)-1) if I[i][2]+I[i][1]-.25>I[i+1][2]+.25])
