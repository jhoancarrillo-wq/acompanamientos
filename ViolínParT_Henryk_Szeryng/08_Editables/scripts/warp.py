# tiempo nuevo (T, sincronizado con la voz) -> tiempo de escena original (t)
import numpy as np,json
from scipy.interpolate import PchipInterpolator as P
K=[(0,0),(1.6,1.5),(9.3,5.2),(11.93,7.83),(14.9,10.8),(18.0,13.9),(22.55,15.85),(23.83,17.08),(27.0,20.2),(30.75,20.6),(35.25,23.9),(36.15,24.8),(40.7,25.2),(46.4,30.35),(49.55,33.4),(50.63,34.48),(52.3,36.15),(56.65,39.5),(58.65,41.5),(61.5,44.35),(68.6,46.5),(71.2,49.1),(73.15,50.3),(74.35,51.5),(86,63.15),(99,76.15)]
a=np.array(K,float);w=P(a[:,0],a[:,1]);T=np.arange(0,98.6,1/30);W=w(T);assert (np.diff(W)>0).all()
inv=lambda t:float(np.interp(t,W,T))
INI=[0,7.83,17.06,24.78,34.48,42.53,51.5,62.13]
F=[int(np.argmax(W>=x)) for x in INI]+[2940]
if __name__=='__main__':
    open('v/warp.js','w').write('export const W_='+json.dumps([round(float(x),4) for x in W])+';');print(F,np.diff(F))
