import numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve,resample_poly
SR=48000;N=98*SR;from warp import inv;r=np.random.default_rng(4)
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
    P=[(6.2,.45,0,.5),(6.95,.6,0,.9),(7.4,.4,-.4,.5),(7.55,.4,.4,.5),(7.7,.42,-.2,.5),(7.85,.42,.2,.5),(8.0,.45,0,.5),(10.6,.7,0,.7),(12.4,.4,.5,.6),(16.0,.5,-.5,.6),(16.1,.45,.5,.6),(16.25,.45,-.3,.6),
       (16.6,.4,-.3,.45),(17.2,.4,.3,.45),(17.8,.4,-.3,.45),(18.45,.4,.3,.45),(19.1,.42,0,.45),(20.8,.35,0,.9),(21.2,.35,-.4,.7),(21.5,.35,.4,.7),(24.0,.6,0,.9),(30.7,.55,.3,.6),(33.6,.55,-.2,1.0),(34.7,.5,0,1.1),(36.7,.55,-.4,.6),(38.0,.55,.4,.6),(41.75,.6,0,.9),(46.85,.55,.2,.7),
       (52.3,.4,-.4,.6),(52.5,.4,0,.6),(52.7,.4,.4,.6),(56.5,.5,-.4,.9),(58.65,.5,0,.9),(60.25,.5,.4,.9),(61.3,.6,0,1.1),(62.65,.55,0,.8),(68.85,.6,0,.9)]
    for t,g,p,d in P: pagina(t,g,p,d)
    # el violín que se va deja un silencio: respiración grave en cada hueco
    for t,g in((6.3,.5),(57.2,.3),(59.35,.3),(60.95,.3),(15.5,.6)):
        q=np.arange(int(1.4*SR))/SR;x=np.sin(2*np.pi*(46*q+1.4*(1-np.exp(-q*16))))*np.exp(-q*4)+lp(nz(1.4),220)*np.exp(-q*6)*1.6;put('golpe',rev(x,2.6,600,.5,11),t,g*.2)
    def clic(t,g): q=np.arange(2600)/SR;put('papel',rev((np.sin(2*np.pi*1500*q)*.6+np.sin(2*np.pi*620*q))*np.exp(-q*260),.7,2600,.35,12),t,g)
    clic(.12,.24);clic(53.0,.16)
    for a,d in((11.2,.8),(11.75,.8),(12.5,1.1),(25.9,1.2),(27.1,1.1),(31.0,.8),(31.85,.5),(32.35,.6),(47.25,.65),(47.75,.55),(63.55,.85),(64.4,.95),(65.45,.6)):
        n=int(d*SR);q=np.arange(n)/SR;e=np.abs(np.sin(2*np.pi*q*3.7+np.sin(q*9)))**.6;put('pluma',bp(nz(d),2300,6500)[:n]*e[:n]*env(n,.05,.1),a,.040,.1)
    # viento de 1939 y aire de las salas
    w=r.standard_normal((2,N));t=np.arange(N)/SR;put('amb',tramo(bp(w,180,700)*(.6+.4*np.sin(t*1.3)),14.2,20.5,1,1.5),0,.10)
    put('amb',tramo(lp(w,240),0,7.5,.6,1),0,.13);put('amb',tramo(lp(r.standard_normal((2,N)),420),20.6,24.2,.8,.6),0,.07);put('amb',tramo(lp(r.standard_normal((2,N)),300),41.8,62,1,1),0,.07)
    for _ in range(18): put('sala',rev(papel(r.uniform(.2,.5),300,2200,14),1.6,1900,.6,8),r.uniform(21,23.6),r.uniform(.05,.14),r.uniform(-.8,.8))
    # telón: cierra y abre
    put('papel',bp(nz(1.2),300,2200)*env(int(1.2*SR),.4,.3),50.3,.10);put('papel',bp(nz(1.5),260,1900)*env(int(1.5*SR),.25,.5),51.6,.085)
    for t,g,p,d in((37.0,.55,0,.8),(40.2,.5,-.5,.7),(65.0,.5,0,.8),(68.0,.4,.5,.7)): pagina(t,g,p,d,True)
    for a,d in((37.5,.6),(38.0,.9),(38.7,.7)):
        k=int(d*SR);q=np.arange(k)/SR;e=np.abs(np.sin(2*np.pi*q*3.7+np.sin(q*9)))**.6;put('pluma',bp(nz(d),2300,6500)[:k]*e[:k]*env(k,.05,.1),a,.040,.1,True)
    return B
