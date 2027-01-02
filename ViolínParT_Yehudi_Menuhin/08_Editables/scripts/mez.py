import numpy as np,soundfile as sf,subprocess as s
from scipy.signal import resample_poly
from snd import *
V={'1a':.2,'1b':2.6,'1c':7.0,'2a':9.2,'2b':14.6,'2c':17.7,'3a':20.5,'4a':23.75,'5a':27.9,'6a':34.1,'6b':39.0,'6c':43.5,'6d':46.15,'7a':49.35,'7b':53.45,'8a':56.85,'8b':59.3,'8c':62.35,'8d':63.95,'9a':68.25,'9b':70.4}
if __name__=="__main__":
    v=np.zeros(N)
    for k,t in V.items(): x,q=sf.read(f'tts/{k}.wav');x=resample_poly(x,SR,q);i=int(t*SR);v[i:i+len(x)]+=x
    v=hp(v,75);v=v+.38*lp(v,210)-.22*bp(v,2600,4200)+.10*hp(v,7000)
    e=np.sqrt(lp(v**2,9,1).clip(1e-12));v=v*np.minimum(1,(.10/e)**.45);v/=np.abs(v).max()*1.25
    V2=rev(v,.55,3000,.10,21)[:,:N];act=lambda f,g:np.clip(np.sqrt(lp((np.abs(v)>.02).astype(float),f,1).clip(0,1))*g,0,1)
    a1=act(2.2,1.25);a2=act(1.3,1.35)
    G={'papel':.34,'golpe':1.,'pluma':1.,'amb':1.,'sala':1.};D={'papel':.25,'golpe':.3,'pluma':.35,'amb':.2,'sala':.3}
    m=np.zeros((2,N));st={}
    for k,b in hacer().items(): st[k]=b*G[k]*(1-D[k]*a1);m+=st[k]
    a=np.frombuffer(s.run(['ffmpeg','-v','error','-i','mus/k1.mp3','-af','highpass=f=38','-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,'float32').reshape(-1,2).T.astype(float)
    mus=np.zeros((2,N))
    def pon(v0,v1,src,fi,fo,g,wet=.12,d=1.8,obj=.075):
        n=int((v1-v0)*SR);t=np.arange(n)/SR;i=int(src*SR);x=a[:,i:i+n].copy();ee=np.sqrt(lp((x**2).mean(0),.5,1).clip(1e-9));x*=np.minimum(9,(obj/ee)**.6)*g*np.clip(t/fi,0,1)*np.clip((v1-v0-t)/fo,0,1)**1.3
        y=rev(x,d,3600,wet,31);i=int(v0*SR);q=min(y.shape[1],N-i);mus[:,i:i+q]+=y[:,:q]
    pon(.25,17.1,4.55,.05,.7,.95,.20,2.2)          # violín solo: gancho y nombre
    pon(19.9,22.85,125.0,.25,.05,.95)               # brillo de Berlín, cortado con la luz
    pon(27.5,34.6,88.5,.9,1.3,1.25,.16,2.2)         # Belsen
    pon(34.0,46.9,32.0,1.2,1.2,.85)                 # la carta
    pon(47.45,56.4,23.25,.05,2.2,.95,.18,2.4)        # entra el piano: Britten; se apaga con el violín
    pon(67.9,75,4.55,.05,1.6,1.10,.24,2.6)           # vuelve el violín solo
    mus*=1-.57*a2;st['musica']=mus;mix=V2*.95+m+mus;t=np.arange(N)/SR;mix*=np.clip((75-t)/.5,0,1);pk=np.abs(mix).max();print('pico',pk);mix/=max(1,pk/.95)
    for f,x in(('mezcla',mix),('solo_voz',V2),('sin_voz',m+mus),('solo_musica',mus)): sf.write(f'{f}.wav',x.T.astype('float32'),SR)
    L=lambda x,k:20*np.log10(np.sqrt((x[:,k*SR:(k+2)*SR]**2).mean())+1e-6)
    print('voz/música/sfx:',' '.join(f'{k}:{L(V2,k):.0f}/{L(mus,k):.0f}/{L(m,k):.0f}' for k in range(0,75,2)))
    K=sorted(V.items(),key=lambda z:z[1]);I=[(k,sf.info(f'tts/{k}.wav').duration,t) for k,t in K];print('solapes',[(I[i][0],round(I[i][2]+I[i][1]-.25-I[i+1][2]-.25,2)) for i in range(len(I)-1) if I[i][2]+I[i][1]-.25>I[i+1][2]+.25])
