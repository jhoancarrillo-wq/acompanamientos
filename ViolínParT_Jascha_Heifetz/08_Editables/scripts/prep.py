import sys;sys.path.insert(0,'.')
import numpy as np,cv2,glob,os
from bake import fiber,photo,noise
for f in sorted(glob.glob('hei/tx/h_*.png')):
    n=os.path.basename(f)[:-4];m=cv2.imread(f,-1)
    if n.startswith('h_ll'): cv2.imwrite(f'v3/tex/{n}.png',m);continue
    m=m if m.shape[2]==4 else np.dstack([m,np.full(m.shape[:2],255,'uint8')]);m=m.astype('float32');h,w=m.shape[:2];a=m[...,3]/255;g=fiber(h,w,len(n)+ord(n[2]));l=noise(h,w,260,3,ord(n[3]))
    e=np.clip(a-cv2.erode(a,np.ones((3,3))),0,1);m[...,:3]=m[...,:3]*(1+.075*g+.05*l)[...,None]+26*e[...,None];cv2.imwrite(f'v3/tex/{n}.png',m.clip(0,255).astype('uint8'))
photo('hb','hei/ph/34.jpg',1000,'sep',crop=(.06,.075,.94,.93),seed=81)
photo('hv','hei/ph/30f.jpg',1100,'sep',seed=82,gamma=.92)
photo('hr','hei/ph/32.jpg',1260,'sep',crop=(.07,.06,.94,.90),seed=83,gamma=.95)
photo('he','hei/ph/elman.jpg',800,'sep',crop=(.13,.045,.93,.70),seed=84)
photo('hg','hei/ph/godowsky.jpg',800,'sep',crop=(.14,.13,.96,.70),seed=85)
