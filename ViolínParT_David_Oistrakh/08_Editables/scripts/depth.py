import onnxruntime as o,numpy as np,cv2,sys
s=o.InferenceSession('dep/da2.onnx')
for f in sys.argv[1:]:
    im=cv2.imread(f);h,w=im.shape[:2];k=700/max(h,w);a=cv2.resize(im,(max(14,round(w*k/14)*14),max(14,round(h*k/14)*14)),interpolation=cv2.INTER_AREA)[:,:,::-1]/255.
    x=((a-[.485,.456,.406])/[.229,.224,.225]).transpose(2,0,1)[None].astype('float32')
    d=s.run(None,{s.get_inputs()[0].name:x})[0].squeeze();d=(d-d.min())/(d.max()-d.min())
    d=cv2.GaussianBlur(cv2.dilate(d,np.ones((5,5))),(0,0),2.5);n=f.split('/')[-1].split('.')[0]
    cv2.imwrite(f'dep/{n}.png',(d*255).astype('uint8'));print(n,d.shape)
