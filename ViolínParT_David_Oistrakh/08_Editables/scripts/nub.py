import numpy as np
from bake import *
def capa(n,w,h,c,seed,rel=95,top=230):
    r=np.random.default_rng(seed);x=np.linspace(0,1,w);p=sum(a*np.sin(2*np.pi*(f*x+r.random())) for f,a in[(1.1,.55),(2.3,.38),(4.7,.2),(9.1,.09)])
    y=np.mgrid[:h,:w][0].astype('float32');d=y-(top+p*rel)[None]+noise(h,w,46,4,seed)*6+noise(h,w,7,2,seed+4)*1.5
    lat=np.minimum(np.arange(w),w-1-np.arange(w))[None]-8.;d=np.minimum(d,lat)
    f=fiber(h,w,seed);c=np.array(c[::-1])/255;g=1.18-.5*np.clip((d-10)/520,0,1)
    rgb=c*(1+f*.05)[...,None]*g[...,None];e=(1-((d-11-noise(h,w,15,3,seed+2)*3)/2).clip(0,1))[...,None];pap=np.array([.74,.68,.60])*(1+f[...,None]*.05)
    save(n,rgb*(1-e)+pap*e*.78,(d/1.6+.5).clip(0,1))
capa('nub1',2000,1000,(17,25,38),3);capa('nub2',2000,1000,(33,47,68),8,120);capa('nub3',2000,1000,(54,74,99),14,105)
