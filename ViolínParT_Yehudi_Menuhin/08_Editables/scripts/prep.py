import sys;sys.path.insert(0,'.')
import numpy as np,cv2
from bake import photo,sheet
photo('m29','men/f/m1.jpg',1000,'sep',seed=3,gamma=1.05,dep='dep/m1.png');photo('m41c','men/f/m3.jpg',1560,'cold',seed=5,crop=(0,0,1,.9),gamma=1.05,dep='dep/m3.png')
photo('m41w','men/f/m3.jpg',1100,'warm',seed=5,crop=(0,0,1,.9),dep='dep/m3.png');photo('m37','men/f/2.jpg',760,'sep',seed=6);photo('m76','men/f/m5.jpg',1100,'sep',seed=7,crop=(0,0,1,.78),dep='dep/m5.png')
sheet('hoj',1100,820,(238,226,198),51);sheet('hoj2',1100,820,(226,218,200),52);sheet('cald',640,760,(238,226,198),53)
# hoja con el hueco recortado de un violín
sheet('hue',820,1420,(232,218,188),54);h=cv2.imread('v3/tex/hue.png',-1).astype('float32')/255;v=cv2.imread('v3/tex/vio.png',-1).astype('float32')[...,3]/255
v=cv2.resize(v,(500,int(500*v.shape[0]/v.shape[1])));v=(v>.55).astype('float32');v=cv2.morphologyEx(v,cv2.MORPH_CLOSE,np.ones((9,9)));m=np.zeros(h.shape[:2],'float32');y=(h.shape[0]-v.shape[0])//2;m[y:y+v.shape[0],160:660]=v;m=cv2.GaussianBlur(m,(0,0),.9)
sh=cv2.GaussianBlur(1-m,(0,0),13);M=np.float32([[1,0,7],[0,1,14]]);sh=cv2.warpAffine(sh,M,(m.shape[1],m.shape[0]),borderMode=cv2.BORDER_REPLICATE)
deep=np.array([30,24,20],'float32')/255*(1.5-1.25*sh)[...,None];rim=cv2.GaussianBlur(m,(0,0),2.5)*(1-m)
h[...,:3]=h[...,:3]*(1-m[...,None])+deep*m[...,None]+.16*rim[...,None];cv2.imwrite('v3/tex/hue.png',(h.clip(0,1)*255).astype('uint8'))
m=cv2.imread('v3/tex/m41c.png',-1).astype('float32');H,W=m.shape[:2];y=np.arange(H);r=np.clip((y-60)/330,0,1);r=r*r*(3-2*r);b=np.clip((H-60-y)/200,0,1);x=np.arange(W);l=np.clip((x-52)/60,0,1)*np.clip((W-52-x)/60,0,1)
m[...,3]=255*(r*b)[:,None]*l[None];cv2.imwrite('v3/tex/m41c.png',m.astype('uint8'))
