import onnxruntime as o,numpy as np,cv2
s=o.InferenceSession('seg/b.onnx',providers=['CPUExecutionProvider']);i=s.get_inputs()[0];print(i.name,i.shape,i.type)
for n,(a,b,c,d) in {'30f':(0,.12,1,.86),'40':(.2,.17,.75,.72)}.items():
    g=cv2.imread(f'ph/{n}.jpg');h,w=g.shape[:2];g=g[int(b*h):int(d*h),int(a*w):int(c*w)];x=cv2.createCLAHE(2.5,(8,8)).apply(g[...,0]);x=cv2.cvtColor(x,cv2.COLOR_GRAY2RGB);x=cv2.resize(x,(1024,1024)).astype('float32')/255;x=((x-[.485,.456,.406])/[.229,.224,.225]).transpose(2,0,1)[None].astype('float32')
    y=s.run(None,{i.name:x})[-1][0,0];y=1/(1+np.exp(-y)) if y.min()<-.01 or y.max()>1.01 else y
    m=cv2.resize(y,(g.shape[1],g.shape[0]));cv2.imwrite(f'seg/{n}_g.png',g);cv2.imwrite(f'seg/{n}_m.png',(m*255).clip(0,255).astype('uint8'));v=g*m[...,None]+np.array([180,120,60])*(1-m[...,None]);cv2.imwrite(f'seg/{n}_v.jpg',v)
