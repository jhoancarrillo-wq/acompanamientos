import numpy as np,soundfile as sf,sys
from scipy.signal import resample_poly
from sfx import SR,N,rev,lp,hp,bp
MUS=sys.argv[1] if len(sys.argv)>1 else None
V={1:.8,2:10.4,3:17.4,4:22.2,5:28.5,6:39.2,7:46.4,8:53.9,9:60.8}
v=np.zeros(N)
for k,t in V.items(): x,s=sf.read(f'tts/dav_{k}.wav');x=resample_poly(x,SR,s);i=int(t*SR);v[i:i+len(x)]+=x
v=hp(v,75);v=v+.38*lp(v,210)-.22*bp(v,2600,4200)+.10*hp(v,7000)
e=np.sqrt(lp(v**2,9,1).clip(1e-12));g=np.minimum(1,(.10/e)**.45);v=v*g;v/=np.abs(v).max()*1.25
V2=rev(v,.55,3000,.10,21)[:,:N]
act=np.sqrt(lp((np.abs(v)>.02).astype(float),2.2,1).clip(0,1));act=np.clip(act*1.25,0,1)   # presencia de voz 0..1
G={'papel':.34,'sirena':.20,'amb':1.0,'calle':.62,'multitud':.34,'aplauso':2.3,'guerra':.20,'avion':.95};D={'sirena':.55,'multitud':.5,'aplauso':.5,'guerra':.4,'avion':.5,'calle':.45,'papel':.15,'amb':.2}
m=np.zeros((2,N));st={}
for k,a in G.items(): x=sf.read(f'au/{k}.wav')[0].T*a*(1-D[k]*act);st[k]=x;m+=x
mus=np.zeros((2,N))
if MUS:
    from musica import musica
    mus=musica();ee=np.sqrt(lp((mus**2).mean(0),.45,1).clip(1e-9));mus*=np.minimum(3,(.07/ee)**.55);tt=np.arange(N)/SR;act2=np.sqrt(lp((np.abs(v)>.02).astype(float),1.3,1).clip(0,1));act2=np.clip(act2*1.35,0,1)
    aut=np.interp(tt,[0,8,26,28,38,49,51.5,54,57.5,58.8,60.2,61.5,66.8,68,70],[.85,.8,.8,.8,.8,.85,.95,.8,1.0,1.45,1.5,.9,.9,1.15,1.1]);mus=mus*aut*(1-.70*act2);st['musica']=mus
mix=V2*.95+m+mus;t=np.arange(N)/SR;mix*=np.clip((70-t)/.5,0,1)
pk=np.abs(mix).max();print('pico',pk);mix/=max(1,pk/.95)
sf.write('mezcla.wav',mix.T.astype('float32'),SR);sf.write('solo_voz.wav',(V2.T).astype('float32'),SR);sf.write('sin_voz.wav',((m+mus).T).astype('float32'),SR)
L=lambda x,k:20*np.log10(np.sqrt((x[:,k*SR:(k+2)*SR]**2).mean())+1e-6)
print('voz/música:',' '.join(f'{k}:{L(V2,k):.0f}/{L(mus,k):.0f}/{L(m,k):.0f}' for k in range(0,70,2)))
r=lambda x,a,b:round(20*np.log10(np.sqrt((x[:,int(a*SR):int(b*SR)]**2).mean())+1e-9),1)
for k,a,b in [('voz',1,8),('sirena',1,8),('calle',11,14),('multitud',23,27),('aplauso',31,33),('guerra',40,45),('avion',47,49.5),('sirena',52,54)]: print(k,a,b,r(V2 if k=='voz' else st[k],a,b))
