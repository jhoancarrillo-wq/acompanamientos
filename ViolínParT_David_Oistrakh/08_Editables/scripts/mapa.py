import json,math,cv2,numpy as np
from bake import fiber,noise,edge,save
W,H=1500,2200;S=2
lo0,lo1=19.2,33.2;la1=61.6
k=W/(lo1-lo0);my=lambda a:math.degrees(math.log(math.tan(math.pi/4+math.radians(a)/2)))
def P(lo,la): return ((lo-lo0)*k,(my(la1)-my(la))*k)
la0=None
def rings(f):
    for ft in json.load(open(f'geo/{f}.json'))['features']:
        g=ft['geometry']
        if not g: continue
        c=g['coordinates'];t=g['type']
        for p in ([c] if t in('Polygon','LineString') else c):
            yield ft['properties'],(p if t.endswith('Polygon') else [p])
def near(r): return any(16<x[0]<36 and 51<x[1]<63.5 for x in r[::5])
def draw(img,rs,col,line=None,th=1):
    q=[np.array([P(min(max(a[0],10),42),min(max(a[1],48),66)) for a in r],float)*S for r in rs]
    q=[(a*16).astype('int32') for a in q]
    if col is not None: cv2.fillPoly(img,q,col,cv2.LINE_AA,4)
    if line is not None: cv2.polylines(img,q,True,line,th,cv2.LINE_AA,4)
land=np.zeros((H*S,W*S),'uint8')
for _,rs in rings('ne_10m_land'):
    if near(rs[0]): draw(land,rs[:1],255)
lake=np.zeros_like(land)
for _,rs in rings('ne_10m_lakes'):
    if near(rs[0]): draw(lake,rs[:1],255)
riv=np.zeros_like(land)
for p,rs in rings('ne_10m_rivers_lake_centerlines'):
    for r in rs:
        if near(r) and (p.get('scalerank') or 0)<=8: cv2.polylines(riv,[(np.array([P(*a[:2]) for a in r])*S*16).astype('int32')],False,255,3,cv2.LINE_AA,4)
water=np.maximum(255-land,lake)
d=cv2.distanceTransform((water>127).astype('uint8'),cv2.DIST_L2,5)/S
w=cv2.resize(water,(W,H),interpolation=cv2.INTER_AREA)/255.;d=cv2.resize(d,(W,H));riv=cv2.resize(riv,(W,H),interpolation=cv2.INTER_AREA)/255.
ring=(np.abs(((d+2)%11)-2)<.8)*(d<40)*(1-d/40)*.5
L=np.array([.66,.73,.74]);A=np.array([.50,.43,.36])
f=fiber(H,W,77);n=noise(H,W,300,4,7)
img=L*(1-w[...,None])+A*w[...,None]
img=img*(1-ring[...,None]*w[...,None]*.5)
coast=cv2.GaussianBlur(w,(0,0),1.2);coast=(4*coast*(1-coast)).clip(0,1);img=img*(1-.75*coast[...,None]);img=img*(1-.4*(riv*(1-w))[...,None])
# sombreado de tierra junto a la costa
dl=cv2.distanceTransform((w<.5).astype('uint8'),cv2.DIST_L2,5);img=img*(1-.13*np.exp(-dl/16)*(1-w))[...,None]
for la in range(54,62):  # reticula
    y=int(P(20,la)[1]); 
    if 0<y<H: img[y:y+2]*=.86
for lo in range(20,34,2): x=int(P(lo,58)[0]);img[:,x:x+2]*=.86
for x in range(W//4,W,W//4): # pliegues
    g=np.exp(-((np.arange(W)-x)/9.)**2)*.16-np.exp(-((np.arange(W)-x-10)/9.)**2)*.10;img*=(1-g)[None,:,None]
img*=(1+f*.035+n*.035)[...,None]
save('mapa0',img,edge(H,W,26,9,70)/1.6+.5)
json.dump({n:P(*c) for n,c in dict(len=(30.32,59.94),pskov=(28.33,57.82),riga=(24.11,56.95),til=(21.88,55.08),kon=(20.51,54.71),tal=(24.75,59.44),nov=(31.28,58.52),dau=(26.53,55.87),hel=(24.94,60.17),ost=(28.36,57.35),shl=(31.03,59.94),mga=(31.06,59.75)).items()},open('geo/p.json','w'));print(open('geo/p.json').read())
