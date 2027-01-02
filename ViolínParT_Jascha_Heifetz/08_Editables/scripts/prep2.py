import sys;sys.path.insert(0,'..')
import numpy as np,cv2
from bake import fiber,noise
def rec(n,src,y1,W,borde,gam,seed):
    g=cv2.imread(f'seg/{src}_g.png')[...,0].astype('float32');m=cv2.imread(f'seg/{src}_m.png',0).astype('float32')/255;h=int(y1*g.shape[0]);g,m=g[:h],m[:h]
    xs=np.where((m>.5).any(0))[0];ys=np.where((m>.5).any(1))[0];a,b,c=max(0,xs[0]-4),xs[-1]+5,max(0,ys[0]-4);g,m=g[c:,a:b],m[c:,a:b]
    k=W/g.shape[1];g=cv2.resize(g,None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC);m=cv2.resize(m,None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC)
    p=borde*3;g=np.pad(g,((p,0),(p,p)),mode='edge');m=np.pad(m,((p,0),(p,p)))
    h,w=g.shape;s=(np.clip((g-g[m>.9].min())/(np.percentile(g[m>.9],99.6)-g[m>.9].min()),0,1)**gam)
    lo,hi=np.array([22,32,42.]),np.array([196,226,244.]);im=lo+(hi-lo)*s[...,None]          # BGR sepia
    f=fiber(h,w,seed);im*=(1+.05*f)[...,None]
    d=cv2.distanceTransform((m<.5).astype('uint8'),cv2.DIST_L2,5);r=borde*(1+.34*noise(h,w,46,3,seed+1)+.13*noise(h,w,9,2,seed+2));al=np.clip(np.maximum(r,borde*.45)-d+.5,0,1)
    pa=np.array([190,214,228.])*(1+.07*f)[...,None];M=np.clip(m,0,1)[...,None];out=pa*(1-M)+im*M
    cv2.imwrite(f'../v3/tex/{n}.png',np.dstack([out,al*255]).clip(0,255).astype('uint8'));print(n,w,h)
rec('hfv','30f',.93,1000,9,1.25,91)
rec('hfs','40',.66,900,9,1.15,92)
