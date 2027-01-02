import numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve,resample_poly
SR=48000;N=75*SR;r=np.random.default_rng(4)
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

def tramo(x,a,b,fa=1,fb=1): t=np.arange(N)/SR;return x*np.clip((t-a)/fa,0,1)*np.clip((b-t)/fb,0,1)
def hacer():
    P=[(8.5,.65,0,1.3),(9.25,.45,-.4,.6),(9.4,.45,.4,.6),(9.6,.4,-.2,.6),(9.9,.55,0,.8),(14.8,.6,.1,.9),(15.65,.5,.4,.7),(20.3,.45,0,.8),(22.95,.6,0,.9),(23.75,.75,-.3,.6),(24.8,.75,.3,.6),(25.7,.85,0,.6),(26.5,.6,0,1.1),
      (27.95,.4,-.3,.6),(28.12,.4,.2,.6),(28.3,.42,-.1,.6),(28.47,.42,.3,.6),(28.64,.45,0,.6),(33.3,.55,0,1.2),(43.6,.4,0,1.6),(48.4,.6,0,.9),(55.8,.55,0,1.0),(59.0,.6,-.4,.8),(62.8,.6,.4,.8)]
    for t,g,p,d in P: pagina(t,g,p,d)
    # golpe seco de cada año del calendario
    for t,g in((24.0,.5),(25.05,.6),(25.95,.75)):
        q=np.arange(int(1.4*SR))/SR;x=np.sin(2*np.pi*(46*q+1.4*(1-np.exp(-q*16))))*np.exp(-q*4)+lp(nz(1.4),220)*np.exp(-q*6)*1.6;put('golpe',rev(x,2.6,600,.5,11),t,g*.21)
    # interruptores: la ventana y el foco
    def clic(t,g): q=np.arange(2600)/SR;put('papel',rev((np.sin(2*np.pi*1500*q)*.6+np.sin(2*np.pi*620*q))*np.exp(-q*260),.7,2600,.35,12),t,g)
    clic(13.75,.20);clic(22.8,.30);clic(67.75,.14)
    # pluma sobre papel
    for a,d in((16.7,1.2),(18.25,.7),(39.25,1.15),(40.35,1.15),(41.45,.65),(42.05,1.),(59.55,1.1),(60.7,.8),(64.2,.8),(64.95,.75),(65.65,.6)):
        n=int(d*SR);q=np.arange(n)/SR;e=np.abs(np.sin(2*np.pi*q*3.7+np.sin(q*9)))**.6;put('pluma',bp(nz(d),2300,6500)[:n]*e[:n]*env(n,.05,.1),a,.040,.1)
    # telón
    put('papel',bp(nz(1.2),300,2200)*env(int(1.2*SR),.4,.3),19.1,.10);put('papel',bp(nz(1.5),260,1900)*env(int(1.5*SR),.25,.5),19.95,.085)
    # aire de sala; público que se acomoda en Belsen; sala vacía en Berlín
    w=lp(r.standard_normal((2,N)),240);put('amb',tramo(w,0,9,.6,1.2),0,.13);put('amb',tramo(w,23,28,.6,1),0,.13)
    put('amb',tramo(lp(r.standard_normal((2,N)),420),27.4,34.5,1,1),0,.06);put('amb',tramo(lp(r.standard_normal((2,N)),300),48.9,68,.8,1),0,.085)
    for _ in range(26):
        t=r.uniform(28.9,31.4);put('sala',rev(papel(r.uniform(.2,.5),300,2200,14),1.6,1900,.6,8),t,r.uniform(.05,.16),r.uniform(-.8,.8))
    for t,p in((50.1,.5),(52.9,-.4)): # un crujido de silla en la sala casi vacía
        q=np.arange(int(.5*SR))/SR;f=230+60*np.sin(q*9);x=np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*(np.sin(2*np.pi*23*q)>.2);put('sala',rev(bp(x,300,1700)*env(len(q),.2,.5),3.0,1800,.72,9),t,.05,p)
    return B
