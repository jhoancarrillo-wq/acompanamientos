import wave,numpy as np
from piper import PiperVoice,SynthesisConfig
L={'1a':"Julio de mil novecientos cuarenta y cinco.",'1b':"En Berguen Bélsen, un campo de concentración recién liberado, un violinista sale a tocar.",'1c':"Se llama Yejudi.",
'2a':"Antes de que naciera, en Nueva York, una casera presumió ante sus padres de no aceptar judíos.",'2b':"Su madre decidió que el niño llevaría esa palabra por nombre.",'2c':"Yejudi: judío.",
'3a':"A los doce años, deslumbró en Berlín.",'4a':"Cuatro años después, los nazis tomaron el poder.",
'5a':"No volvió a Alemania hasta julio de mil novecientos cuarenta y cinco, para tocar ante los supervivientes.",
'6a':"Entre el público estaba Anita Lásker, violonchelista de la orquesta de Áuschvits.",'6b':"¿Quién habría creído que el campo de Bélsen oiría tocar a Yejudi Ménuin?, escribió.",'6c':"Aunque quien la dejó hipnotizada, fue el pianista.",'6d':"Era Ben yamin Briten.",
'7a':"En mil novecientos cuarenta y siete tocó en Berlín, también para los alemanes.",'7b':"Muchos supervivientes lo boicotearon.",
'8a':"Al día siguiente fue a verlos, sin su violín.",'8b':"El amor, y no el odio, curará el mundo, les dijo.",'8c':"Uno de ellos respondió:",'8d':"Usted y nosotros no tenemos un idioma en común.",
'9a':"¿Es la música un idioma universal?",'9b':"Se llamaba Yejudi Ménuin."}
p=PiperVoice.load('tts/es_ES-davefx-medium.onnx');t=0
for k,l in L.items():
    f=f'men/tts/{k}.wav'
    with wave.open(f,'wb') as w: p.synthesize_wav(l,w,syn_config=SynthesisConfig(length_scale=1.02))
    with wave.open(f) as w: n=w.getnframes();sr=w.getframerate();x=np.frombuffer(w.readframes(n),'int16')/32768
    i=np.where(np.abs(x)>.02)[0];a,b=i[0]/sr,i[-1]/sr;t+=b-a
    print(k,f'{n/sr:.2f} habla {a:.2f}-{b:.2f}',''.join(sum(p.phonemize(l),[])))
print('total',round(t,1))
