import wave,numpy as np,json
from piper import PiperVoice,SynthesisConfig
L={'1a':"Jénrik Shéring tenía un Estradivárius de cuarenta mil dólares.",'1b':"Y lo regaló.",
'2a':"Nació en Polonia en mil novecientos dieciocho.",'2b':"A los catorce años, ya tocaba a Brams con orquesta.",'2c':"Seis años después, llegó la guerra.",
'3a':"Hablaba tantos idiomas, que el general Shikórski lo hizo su intérprete.",'3b':"Y dio más de trescientos conciertos para soldados heridos.",
'4a':"En mil novecientos cuarenta y dos, fueron a México, a pedir asilo para miles de polacos.",'4b':"La interpretación más difícil de mi vida, la llamó.",
'5a':"México dijo que sí.",'5b':"Más de mil cuatrocientos encontraron refugio en Guanajuato.",'5c':"Y él se hizo mexicano.",
'6a':"En mil novecientos cincuenta y cuatro, Ártur Rúbinstain lo oyó tocar a Baj.",'6b':"Me hizo llorar, recordó.",'6c':"Y lo animó a volver a los grandes escenarios.",
'7a':"Se hizo famoso.",'7b':"Y empezó a regalar sus violines.",'7c':"El Estradivárius, a Jerusalén.",'7d':"Un Guarnéri, a México.",'7e':"Otros, a sus alumnos.",
'8a':"¿Por qué?",'8b':"La posesión no es solo física, explicó.",'8c':"Sentía que seguía vibrando con quienes los tocaban.",
'9a':"¿De quién es un violín?",'9b':"¿De quien lo tiene, o de quien lo hace sonar?"}
p=PiperVoice.load('tts/es_ES-davefx-medium.onnx');R={};t=0
for k,l in L.items():
    f=f'sze/tts/{k}.wav'
    with wave.open(f,'wb') as w: p.synthesize_wav(l,w,syn_config=SynthesisConfig(length_scale=1.02))
    with wave.open(f) as w: n=w.getnframes();sr=w.getframerate();x=np.frombuffer(w.readframes(n),'int16')/32768
    i=np.where(np.abs(x)>.02)[0];a,b=i[0]/sr,i[-1]/sr;t+=b-a;R[k]=(round(a,2),round(b,2));print(k,R[k],''.join(sum(p.phonemize(l),[])))
json.dump(R,open('sze/hab.json','w'));print('habla',round(t,1))
