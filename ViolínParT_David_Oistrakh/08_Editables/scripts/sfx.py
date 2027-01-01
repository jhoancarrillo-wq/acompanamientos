import numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve,resample_poly
SR=48000;N=70*SR;r=np.random.default_rng(4)
def bp(x,a,b,o=2): return sosfilt(butter(o,[a,b],'band',fs=SR,output='sos'),x)
def lp(x,f,o=2): return sosfilt(butter(o,f,'low',fs=SR,output='sos'),x)
def hp(x,f,o=2): return sosfilt(butter(o,f,'high',fs=SR,output='sos'),x)
def ir(d,br,seed=1):
    g=np.random.default_rng(seed);t=np.arange(int(SR*d*1.2))/SR;o=[]
    for c in range(2): n=g.standard_normal(len(t))*10**(-3*t/d);n=lp(n,br)*.7+lp(n*np.exp(-t*3),br*2.2)*.3;n[:int(.012*SR)]*=.2;o.append(n/np.sqrt((n**2).sum()))
    return np.array(o)
def rev(x,d=2.,br=3500,wet=.4,seed=1):
    x=np.atleast_2d(x);x=np.repeat(x,2,0) if len(x)==1 else x;h=ir(d,br,seed);return np.array([np.r_[x[c],np.zeros(h.shape[1]-1)]*(1-wet)+fftconvolve(x[c],h[c])*wet for c in(0,1)])
B={}
def put(bus,x,t,g=1,pan=0.):
    b=B.setdefault(bus,np.zeros((2,N)));x=np.atleast_2d(x)
    if len(x)==1: a=(pan+1)*np.pi/4;x=np.vstack([x[0]*np.cos(a),x[0]*np.sin(a)])*1.2
    i=int(t*SR);j=0
    if i<0: j=-i;i=0
    n=min(x.shape[1]-j,N-i)
    if n>0: b[:,i:i+n]+=x[:,j:j+n]*g
def nz(d): return r.standard_normal(int(d*SR))
def env(n,a,b): t=np.linspace(0,1,n);return np.minimum(1,t/a)*np.minimum(1,(1-t)/b)
def papel(d=.6,lo=1400,hi=7500,gr=26):  # roce de papel: granos irregulares sobre un soplo
    n=int(d*SR);e=np.zeros(n)
    for _ in range(int(gr*d)):
        i=r.integers(0,n);L=int(SR*r.uniform(.004,.045));k=np.exp(-np.arange(L)/(L*.3))*r.uniform(.2,1)**2;m=min(L,n-i);e[i:i+m]+=k[:m]
    x=bp(nz(d),lo,hi)*(e*1.1+.16*env(n,.35,.5))+bp(nz(d),320,1300)*.45*(.12+.5*e)*env(n,.2,.6);return x*env(n,.08,.25)*.55
def golpe(f=95,d=.22): t=np.arange(int(d*SR))/SR;return np.sin(2*np.pi*(f*t+18*(1-np.exp(-t*40))/40*6))*np.exp(-t*22)+lp(nz(d),900)*np.exp(-t*70)*1.4
def pagina(t,g=.5,pan=0,d=.65): put('papel',papel(d),t,g,pan);put('papel',golpe(),t+d*.45,g*.28,pan)
# papel, sincronizado con cada pliegue
for t,g,p,d in [(.05,.35,-.3,.5),(8.95,.6,0,.9),(9.3,.45,.4,.7),(9.75,.5,.1,.6),(10.0,.55,-.1,.6),(10.3,.35,-.5,.5),(10.5,.35,.5,.5),(12.9,.5,.1,.8),(15.5,.4,-.4,.5),(15.72,.4,.4,.6),(16.1,.4,-.2,.6),(21.2,.6,.2,1.1),(21.9,.4,0,.6),(22.55,.5,-.2,.6),(22.95,.45,.4,.6),(24.7,.75,0,1.1),(30.6,.5,0,.7),(34.4,.5,.3,.7),(38.3,.65,-.3,.8),(38.65,.6,.4,.8),(42.0,.45,0,1.3),(42.95,.55,-.3,.7),(43.45,.55,.3,.7),(45.1,.6,0,1.3),(48.9,.5,0,1.5),(61.7,.55,0,.9),(63.5,.32,0,2.2)]: pagina(t,g,p,d)
# madera: postigos de la ventana y arco sobre la mesa
for t in(14.55,15.3): put('papel',(np.sin(2*np.pi*410*np.arange(7000)/SR)+.6*np.sin(2*np.pi*1090*np.arange(7000)/SR))*np.exp(-np.arange(7000)/900),t,.05,.1)
put('papel',golpe(140,.16),16.75,.18,.2)
# sirena mecánica lejana
def sirena(d,f0,f1,per,ini=3.2,seed=0):
    t=np.arange(int(d*SR))/SR;f=np.where(t<ini,f0*.35+(f1-f0*.35)*np.sin(np.clip(t/ini,0,1)*np.pi/2)**1.4,(f0+f1)/2+(f1-f0)/2*np.cos(2*np.pi*(t-ini)/per));ph=2*np.pi*np.cumsum(f)/SR
    x=sum(np.sin(k*ph+k*.3)/k**1.15*w for k,w in[(1,1),(2,.55),(3,.6),(4,.2),(5,.25)]);x+=.5*np.sin(ph*1.333)+.15*np.sin(ph*2.667);return lp(x,1100)*.3
s=rev(sirena(8.6,235,425,4.6)*env(int(8.6*SR),.1,.25),3.2,1500,.72,3);put('sirena',s,.15,.30)
s=rev(sirena(7.6,245,440,4.2,2.3)*env(int(7.6*SR),.05,.45),3.4,1700,.66,5);put('sirena',s,51.3,.50)
# ambiente de ciudad sitiada / aire
w=lp(r.standard_normal((2,N)),240)*(.6+.4*np.sin(np.arange(N)/SR*.7))
def tramo(x,a,b,fa=1,fb=1): t=np.arange(N)/SR;return x*np.clip((t-a)/fa,0,1)*np.clip((b-t)/fb,0,1)
put('amb',tramo(w,0,9.5,.5,1.2),0,.16);put('amb',tramo(w,39,51,1.5,1.5),0,.17)
# calle de Odesa: cascos (trote) y campana
def casco(f): t=np.arange(4200)/SR;return (np.sin(2*np.pi*f*t)*np.exp(-t*75)+.5*np.sin(2*np.pi*f*2.3*t)*np.exp(-t*120)+bp(nz(4200/SR),900,3600)*np.exp(-t*110)*.5)
t=10.6;k=0
while t<14.9:
    u=(t-10.6)/4.3;g=.20*np.sin(np.pi*min(1,u*.93+.05))**.8;put('calle',casco(r.uniform(520,680) if k%2 else r.uniform(640,800)),t,g*r.uniform(.75,1.1),-.7+1.4*u);t+=(.185 if k%2 else .165)+r.uniform(-.01,.01);k+=1
put('calle',tramo(bp(r.standard_normal((2,N)),180,900),10.3,15.6,.8,1.4),0,.022)
for tt in(10.45,12.6):
    q=np.arange(int(3.2*SR))/SR;put('calle',sum(a*np.sin(2*np.pi*392*p*q)*np.exp(-q*d) for p,a,d in[(1,.5,1.1),(2.0,.6,1.5),(2.41,.35,2),(3.01,.25,2.6),(4.2,.15,4)]),tt,.045,.5)
B['calle']=rev(B['calle'],1.3,2600,.28,6)[:,:N]
# multitud 1917: voces formánticas lejanas, sin palabras
v=np.zeros((2,N))
for i in range(46):
    d=r.uniform(.25,.9);n=int(d*SR);tt=np.arange(n)/SR;f=r.uniform(95,210)*(1+.06*np.sin(tt*r.uniform(5,14)));x=np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*.4+r.standard_normal(n)*.25;F=r.uniform(420,780);x=bp(x,F*.8,F*1.25)+.5*bp(x,F*2.1,F*2.7);x*=env(n,.3,.4);a=r.uniform(.2,.8);i0=int(r.uniform(22.0,26.9)*SR);v[0,i0:i0+n]+=x*a;v[1,i0:i0+n]+=x*(1-a)
put('multitud',rev(v,1.8,1700,.75,8)[:,:N],0,.26);put('multitud',tramo(bp(r.standard_normal((2,N)),220,760),21.9,27.6,1,1.1),0,.035)
# telón
put('papel',bp(nz(2.3),260,1900)*env(int(2.3*SR),.25,.5),28.35,.075);put('papel',bp(nz(1.1),300,2200)*env(int(1.1*SR),.4,.3),26.95,.10)
# aplausos en sala
ap=np.zeros((2,int(5.2*SR)))
for p in range(150):
    t=r.uniform(0,.7);per=r.uniform(.19,.31);a=r.uniform(.15,1)**1.6;pn=r.uniform(.1,.9);F=r.uniform(900,2200);fin=r.uniform(2.6,4.9)
    while t<fin:
        L=int(SR*.022);c=bp(r.standard_normal(L+300),F*.7,F*1.6)[300:]*np.exp(-np.arange(L)/SR*190);i=int(t*SR);g=a*min(1,(fin-t)/1.1);ap[0,i:i+L]+=c*g*(1-pn);ap[1,i:i+L]+=c*g*pn;t+=per*r.uniform(.92,1.08)
put('aplauso',rev(ap,2.1,3800,.55,9),30.3,.075)
# guerra: motores lejanos, golpes sordos y metrónomo
def motor(d,f,seed=0): t=np.arange(int(d*SR))/SR;j=1+.006*np.sin(t*2.1)+.004*np.sin(t*5.3);ph=2*np.pi*np.cumsum(f*j)/SR;x=sum(np.sin(k*ph*q)/k for k in range(1,9) for q in(1,1.013));return lp(x*(1+.35*np.sin(ph*.5)),420)*.2+lp(nz(d),300)*.25
put('guerra',rev(motor(7.2,58)*env(int(7.2*SR),.4,.35),2.4,700,.6,10),39.0,.16,0)
for tt,g in((41.3,.5),(43.0,.8),(44.45,.6)):
    q=np.arange(int(1.6*SR))/SR;x=np.sin(2*np.pi*(38*q+1.6*(1-np.exp(-q*14))))*np.exp(-q*3.2)+lp(nz(1.6),160)*np.exp(-q*3)*2;put('guerra',rev(x,3.,500,.6,11),tt,g*.34)
for i in range(5):
    tt=40.35+i*1.2;q=np.arange(3000)/SR;put('guerra',rev((np.sin(2*np.pi*1750*q)+.5*np.sin(2*np.pi*2900*q))*np.exp(-q*210)+bp(nz(3000/SR),1500,5000)*np.exp(-q*300)*.5,.8,3000,.35,12),tt,.15 if i%2 else .18)
# avión bimotor a baja altura, de derecha a izquierda
d=5.2;t=np.arange(int(d*SR))/SR;dop=1.06-.12/(1+np.exp(-(t-2.6)*2.2));ph=2*np.pi*np.cumsum(79*dop)/SR;x=sum(np.sin(k*ph*q+k)/k**.9 for k in range(1,12) for q in(1,1.019));x=lp(x*(1+.3*np.sin(ph/3)),900)*.14+bp(nz(d),120,700)*.3;g=np.exp(-((t-2.6)/1.35)**2)*.9+.08;g*=env(len(t),.15,.2);pn=np.clip(.9-1.8*t/d,-1,1);a=(pn+1)*np.pi/4;put('avion',np.vstack([x*g*np.cos(a),x*g*np.sin(a)]),45.5,.34)
# sala en silencio, respiración del público
put('amb',tramo(lp(r.standard_normal((2,N)),420),50,60.5,1.2,2),0,.05)
if __name__=="__main__":
  for k,v in B.items(): sf.write(f'au/{k}.wav',(v[:,:N].T).astype('float32'),SR);print(k,round(20*np.log10(np.abs(v).max()+1e-9),1))
