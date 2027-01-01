import cv2,numpy as np
from bake import *
im=cv2.imread('hi/5634.jpg',0);h,w=im.shape;im=cv2.fastNlMeansDenoising(im,None,7,5,15)
sky=560;row=cv2.GaussianBlur(im[:12].mean(0)[None].astype('float32'),(0,0),40);top=np.repeat(row,sky,0);k=np.linspace(.55,1,sky)[:,None]
top=top*k+noise(sky,w,160,4,8)*5;o=np.vstack([top,im.astype('float32')]);o[sky-30:sky+30]=cv2.GaussianBlur(o,(0,0),9)[sky-30:sky+30]
cv2.imwrite('hi/noche.png',o.clip(0,255))
