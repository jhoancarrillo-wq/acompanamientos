import numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve,resample_poly
SR=48000;N=97*SR;inv=lambda t:t;r=np.random.default_rng(4)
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
def put(bus,x,t,g=1,pan=0.,real=False):
    t=t if real or t==0 else inv(t)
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
def pagina(t,g=.5,pan=0,d=.65,real=False):
    t=t if real else inv(t);put('papel',papel(d),t,g,pan,True);put('papel',golpe(),t+d*.45,g*.28,pan,True)

def tramo(x,a,b,fa=1,fb=1): a=inv(a);b=inv(b);t=np.arange(N)/SR;return x*np.clip((t-a)/fa,0,1)*np.clip((b-t)/fb,0,1)
def hacer():
    P=[(7.15,.5,0,.8),(8.2,.6,0,.9),(8.8,.4,-.4,.7),(9.05,.4,.3,.7),(11.15,.7,0,.9),(13.75,.45,.5,.7),(16.2,.55,0,.8),(16.6,.5,0,.8),(16.4,.35,-.5,.9),(19.6,.55,-.4,.8),(20.4,.35,.2,.7),(20.7,.35,-.2,.7),(23.2,.6,.4,.9),(27.0,.45,0,.9),(28.0,.5,-.4,.8),(28.35,.5,.4,.8),(29.05,.35,-.4,.5),(33.5,.35,.4,.5),
       (42.35,.45,-.3,.7),(42.55,.42,.3,.7),(42.75,.42,0,.7),(48.55,.45,0,.6),(50.5,.5,.3,1.0),(57.9,.35,-.3,.5),(59.6,.5,0,.8),(60.95,.55,0,.8),(66.3,.45,0,.7),(69.4,.45,0,.7),(87.4,.5,0,.7),(87.85,.5,0,.8)]
    for t,g,p,d in P: pagina(t,g,p,d)
    for i in range(5):                                # el público se pliega, fila a fila
        for p in(-.6,0,.6): pagina(5.6+i*.34+r.uniform(0,.12),.30+.03*i,p,.55)
    def clic(t,g): q=np.arange(2600)/SR;put('papel',rev((np.sin(2*np.pi*1500*q)*.6+np.sin(2*np.pi*620*q))*np.exp(-q*260),.7,2600,.35,12),t,g)
    clic(.05,.2);clic(74.15,.26)
    for a,d in((11.7,.8),(13.35,.6),(14.0,1.0),(61.4,.95),(62.25,.95),(63.1,.5)):
        n=int(d*SR);q=np.arange(n)/SR;e=np.abs(np.sin(2*np.pi*q*3.7+np.sin(q*9)))**.6;put('pluma',bp(nz(d),2300,6500)[:n]*e[:n]*env(n,.05,.1),a,.040,.1)
    w=lambda:r.standard_normal((2,N));t=np.arange(N)/SR
    for a,b,f,g in((0,8.8,260,.12),(27.9,40.8,320,.085),(82.2,97,240,.06)): put('amb',tramo(lp(w(),f),a,b,.8,1),0,g)
    for _ in range(26): put('sala',rev(papel(r.uniform(.2,.5),300,2200,14),1.6,1900,.6,8),r.uniform(.1,5.2),r.uniform(.05,.13),r.uniform(-.8,.8))
    for _ in range(16): put('sala',rev(papel(r.uniform(.2,.5),300,2200,14),1.6,1900,.6,8),r.uniform(28.5,39.6),r.uniform(.04,.09),r.uniform(-.8,.8))
    put('amb',tramo(bp(w(),140,900)*(.45+.55*np.sin(t*1.05)**2),16.3,23.2,.8,1.4),0,.17)    # oleaje
    put('papel',bp(nz(1.2),300,2200)*env(int(1.2*SR),.4,.3),40.1,.10);put('papel',bp(nz(1.6),260,1900)*env(int(1.6*SR),.25,.5),41.2,.10)
    # camión: llega y se detiene
    x=t-44.0;k=np.clip(x/1.6,0,1)*np.clip((47.4-t)/.9,0,1);f0=34+14*np.exp(-np.maximum(x,0)*.5);ph=2*np.pi*np.cumsum(f0)/SR;mo=sum(np.sin(ph*h+h)*a for h,a in((1,.5),(2,1),(3,.6),(4,.45),(6,.25)))*(1+.25*np.sin(ph*.5));mo=lp(mo,420)+.3*lp(r.standard_normal(N),300)
    put('cielo',mo*k*.030,0,1,-.15);put('cielo',bp(nz(.5),1800,5200)*env(int(.5*SR),.1,.7),46.15,.045)
    # aviones: tres bimotores desafinados con efecto Doppler
    for c,(f1,t0,p) in enumerate(((92,57.3,-.3),(97.5,57.9,.2),(88,58.6,.4))):
        f0=f1*(1+.045*np.tanh((t0-t)/1.1));ph=2*np.pi*np.cumsum(f0)/SR;b=sum(np.sin(ph*h+c*h)*a for h,a in((1,1),(2,.8),(3,.55),(4,.35),(5,.2)));b=lp(b*(1+.35*np.sin(2*np.pi*(2.1+.4*c)*t)),640);e=1/(1+((t-t0)/1.9)**2)**1.2*np.clip((t-54.6)/1.2,0,1)*np.clip((66-t)/4,0,1);put('cielo',b*e*.050,0,1,p)
    # lluvia: soplo y gotas sobre lona
    g=np.clip((t-66.9)/1.6,0,1)*(1-np.clip((t-77.2)/3.2,0,1));ll=bp(w(),900,7800,1)*.55+bp(w(),260,900,1)*.35;put('lluvia',ll*g*.030,0)
    for _ in range(420):
        a=r.uniform(67.2,80);h=r.uniform(.3,1)**2*(1-max(0,min(1,(a-77.2)/3)));q=np.arange(int(.03*SR))/SR;put('lluvia',np.sin(2*np.pi*r.uniform(700,2600)*q)*np.exp(-q*r.uniform(150,320)),a,.030*h,r.uniform(-.9,.9))
    return B
