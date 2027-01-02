import numpy as np,cv2,os,sys
rng=np.random.default_rng(5)
T={'sep':([.10,.58,.97],[.075,.47,.90],[.06,.32,.74]),'cold':([.035,.34,.78],[.055,.41,.83],[.10,.50,.87]),'night':([.02,.13,.30],[.03,.19,.39],[.06,.29,.52]),'warm':([.07,.72,1],[.045,.50,.91],[.04,.27,.68])}
def duo(g,t):
    x=[0,.5,1];return np.stack([np.interp(g,x,c) for c in T[t][::-1]],-1)
def noise(h,w,s,o=3,seed=1):
    r=np.random.default_rng(seed);n=np.zeros((h,w),'float32');a=1
    for k in range(o):
        q=max(1.2,s/2**k);n+=a*cv2.resize(r.standard_normal((int(h/q)+3,int(w/q)+3)).astype('float32'),(w,h),interpolation=cv2.INTER_CUBIC);a*=.55
    return n/n.std()
def fiber(h,w,seed=2):
    r=np.random.default_rng(seed);n=r.standard_normal((h,w)).astype('float32')
    a=cv2.GaussianBlur(n,(0,0),sigmaX=5,sigmaY=.8)*3.5+cv2.GaussianBlur(n,(0,0),sigmaX=.8,sigmaY=4)*2.6+cv2.GaussianBlur(r.standard_normal((h,w)).astype('float32'),(0,0),1.1)*1.3
    return a/a.std()
def save(n,rgb,a): cv2.imwrite(f'v3/tex/{n}.png',(np.dstack([rgb,a]).clip(0,1)*255).astype('uint8'))
def edge(h,w,m,amp,seed):  # distancia firmada a un rectangulo con margen m, rasgada
    y,x=np.mgrid[:h,:w].astype('float32');d=np.minimum(np.minimum(x-m,w-m-x),np.minimum(y-m,h-m-y))
    return d+noise(h,w,42,4,seed)*amp*.62+noise(h,w,6,2,seed+9)*1.1
P=46
def photo(n,src,W,tone,crop=None,seed=1,dep=None,border=15,gamma=1,amp=8):
    im=cv2.imread(src,0).astype('float32')/255;h0,w0=im.shape;c=crop or (0,0,1,1)
    bx=[int(c[0]*w0),int(c[1]*h0),int(c[2]*w0),int(c[3]*h0)];im=im[bx[1]:bx[3],bx[0]:bx[2]]
    H=int(W*im.shape[0]/im.shape[1]);k=W/im.shape[1]
    g=cv2.resize(im,(W,H),interpolation=cv2.INTER_LANCZOS4 if k>1 else cv2.INTER_AREA)
    lo,hi=np.percentile(g,(.5,99.5));g=((g-lo)/(hi-lo)).clip(0,1)**gamma
    g=(g+.35*(g-cv2.GaussianBlur(g,(0,0),2))).clip(0,1)
    G=cv2.copyMakeBorder(g,P,P,P,P,cv2.BORDER_REPLICATE);h,w=G.shape
    f=fiber(h,w,seed);rgb=duo((G+f*.022).clip(0,1),tone)
    d=edge(h,w,P-4,amp,seed);d2=d+border+noise(h,w,15,3,seed+3)*3.2
    mp=np.array({'cold':[.86,.87,.84],'night':[.50,.44,.38]}.get(tone,[.80,.90,.94]))
    pap=mp*(1+f[...,None]*.045)*(1-.22*np.exp(-np.maximum(-d,0)/5))[...,None]
    a=(d/1.6+.5).clip(0,1)[...,None];save(n,rgb*a+pap*(1-a),(d2/1.6+.5).clip(0,1))
    if dep:
        D=cv2.imread(dep,0).astype('float32');hh,ww=D.shape;D=D[int(c[1]*hh):int(c[3]*hh),int(c[0]*ww):int(c[2]*ww)]
        D=cv2.copyMakeBorder(cv2.resize(D,(W,H)),P,P,P,P,cv2.BORDER_REPLICATE)
        e=cv2.GaussianBlur(((d-8)/70).clip(0,1),(0,0),8);cv2.imwrite(f'v3/tex/{n}_d.png',cv2.resize(D*e,(w//2,h//2)).astype('uint8'))
    print(n,w,h,flush=True)
def paper(n,w,h,col,seed=3,con=.05):
    f=fiber(h,w,seed);l=noise(h,w,420,3,seed);c=np.array(col[::-1])[None,None]/255
    cv2.imwrite(f'v3/tex/{n}.jpg',((c*(1+f[...,None]*con+l[...,None]*con*1.3)).clip(0,1)*255).astype('uint8'),[1,93])
def sheet(n,w,h,col,seed,amp=10,border=10):
    f=fiber(h,w,seed);l=noise(h,w,300,3,seed);d=edge(h,w,30,amp,seed);c=np.array(col[::-1])/255
    rgb=c*(1+f[...,None]*.06+l[...,None]*.03)*.97;hi=np.clip(1-d/9,0,1)[...,None]*.35;rgb=rgb*(1-hi)+np.array([.8,.88,.92])*hi*(.3+c.mean()*1.2)+rgb*0
    save(n,rgb,(d/1.6+.5).clip(0,1))
def fig(n,src,tone,g=1.,crop=None):
    im=cv2.imread(src,-1).astype('float32')/255
    gr=im[...,:3].mean(-1)**g;a=im[...,3];f=fiber(*gr.shape,7);k=12
    gr=(gr+.4*(gr-cv2.GaussianBlur(gr,(0,0),2.2))).clip(0,1)
    gr=cv2.copyMakeBorder(gr,40,40,40,40,cv2.BORDER_REPLICATE);a=cv2.copyMakeBorder(a,40,40,40,40,cv2.BORDER_CONSTANT,value=0);f=fiber(*gr.shape,7)
    save(n,duo((gr+f*.018).clip(0,1),tone),a)
if __name__=='__main__':
    R=lambda k,alt:f'hi/{k}.jpg' if os.path.exists(f'hi/{k}.jpg') else alt
    photo('od1','sb/od1.png',1700,'sep',seed=11,dep='dep/od1.png');photo('od2','sb/od2.png',1500,'sep',seed=12,dep='dep/od2.png')
    photo('pe1','img/7d4177c1.jpg',1800,'sep',seed=31,dep='dep/7d4177c1.png',gamma=1.15);photo('pe2','sb/pe2.png',1300,'sep',seed=32,dep='dep/pe2.png')
    photo('st','sb/st.png',900,'sep',seed=21);photo('orq','sb/orq.png',1700,'warm',seed=41,dep='dep/orq.png',gamma=1.25)
    photo('sal','sb/sal.png',900,'warm',seed=42);photo('sala','img/834154bf.jpg',1900,'cold',seed=61,dep='dep/834154bf.png',gamma=1.1);photo('salaw','img/834154bf.jpg',1900,'warm',seed=61,gamma=1.1)
    photo('ret','sb/ret.png',1260,'sep',seed=71)
    fig('oic','sb/oi.png','cold');fig('oiw','sb/oi.png','warm');fig('sil','sb/sil.png','night')
    for n,c,s in [('kraft',(190,160,112),1),('wood',(104,72,43),2),('navy',(24,33,48),3),('slate',(82,76,66),4),('wine',(64,24,18),5),('ink',(26,20,16),6)]: paper(n,1200,2100,c,s)
    for n,w,h,c,s in [('red',1500,420,(140,42,34),8),('cream',900,1200,(236,224,196),9),('dark',1500,700,(13,18,28),10),('blueg',1500,700,(34,47,68),13)]: sheet(n,w,h,c,s)

    photo('ba','hi/noche.png',1700,'night',seed=3,dep='dep/noche.png',gamma=.9)
    photo('ru','hi/601181.jpg',1300,'cold',seed=52,dep='dep/601181.png',crop=(0,0,1,.93));photo('aa','hi/594288.jpg',1300,'cold',seed=53,dep='dep/594288.png')
    # retrato en papel recortado (niveles) a partir de la misma foto
    im=cv2.imread('v3/tex/ret.png',-1).astype('float32')/255;g=im[...,:3].mean(-1);g=cv2.bilateralFilter(g,15,.2,15);g=cv2.GaussianBlur(g,(0,0),5)
    out=np.zeros(im.shape[:2]+(3,),'float32');C=np.array([(24,19,17),(70,50,36),(122,92,62),(182,150,104),(226,204,158),(240,228,200)],'float32')[:,::-1]/255;out[:]=C[0]
    for i,t in enumerate([.13,.27,.42,.58,.74]):
        m=(g>t).astype('float32');sh=cv2.GaussianBlur(np.roll(m,(7,4),(0,1)),(0,0),5);out*=(1-.38*sh)[...,None];m=cv2.GaussianBlur(m,(0,0),1)[...,None]
        out=out*(1-m)+C[i+1]*(1+fiber(*g.shape,i+20)[...,None]*.045)*m
    b0=edge(*g.shape,P-4,8,71);k=(b0/1.6+.5).clip(0,1)[...,None];save('retp',out*k+im[...,:3]*(1-k),im[...,3])
