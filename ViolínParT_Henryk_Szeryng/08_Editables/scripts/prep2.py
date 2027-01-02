import sys;sys.path.insert(0,'.')
import numpy as np,cv2
from bake import sheet
# silueta grande del violín (misma geometría que vio.png)
v=cv2.imread('v3/tex/vio.png',-1)[...,3].astype('float32')/255;b=(v>.55).astype('float32');b=cv2.morphologyEx(b,cv2.MORPH_CLOSE,np.ones((9,9)))
b=cv2.resize(b,None,fx=3,fy=3,interpolation=cv2.INTER_CUBIC);b=cv2.GaussianBlur(b,(0,0),5);a=np.clip((b-.5)*6+.5,0,1);o=np.full((*a.shape,4),255,'uint8');o[...,3]=(a*255).astype('uint8');cv2.imwrite('v3/tex/vsil.png',o)
sheet('mapz',1100,1051,(236,222,190),71);m=cv2.imread('v3/tex/mapz.png',-1).astype('float32');L=cv2.imread('sze/land.png',-1)[...,3].astype('float32')/255;H,W=m.shape[:2];print('mapa',W,H)
l=np.zeros((H,W),'float32');y=(H-L.shape[0])//2;x=(W-L.shape[1])//2;l[y:y+L.shape[0],x:x+L.shape[1]]=L;bd=46;f=np.zeros_like(l);f[bd:-bd,bd:-bd]=1;f=cv2.GaussianBlur(f,(0,0),3);l*=f
s=cv2.warpAffine(cv2.GaussianBlur(l,(0,0),6),np.float32([[1,0,5],[0,1,9]]),(W,H));rng=np.random.default_rng(3);g=cv2.GaussianBlur(rng.standard_normal((H,W)).astype('float32'),(0,0),1.2)*.10
c=m[...,:3]*(1-.38*(s*(1-l)))[...,None];tierra=np.array([98,142,178],'float32')*(1+g)[...,None]*(m[...,:3].mean(2,keepdims=True)/215);e=np.clip(l-cv2.erode(l,np.ones((3,3))),0,1)
m[...,:3]=c*(1-l[...,None])+tierra*l[...,None]+40*e[...,None];cv2.imwrite('v3/tex/mapz.png',m.clip(0,255).astype('uint8'))
p=cv2.imread('sze/pica.png',-1).astype('float32');g=cv2.GaussianBlur(rng.standard_normal(p.shape[:2]).astype('float32'),(0,0),1.5)*.14;p[...,:3]*=(1+g)[...,None];cv2.imwrite('v3/tex/pica.png',p.clip(0,255).astype('uint8'))
