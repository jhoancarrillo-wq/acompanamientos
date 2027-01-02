import wave,numpy as np,json
from piper import PiperVoice,SynthesisConfig
L={'1a':"Jénrik Shéring tenía un Estradivárius.",'1b':"Pagó por él cuarenta mil dólares.",'1c':"En dos mil veinticinco, otro se subastó por más de once millones.",'1d':"Y él, lo regaló.",
'2a':"Nació en Polonia en mil novecientos dieciocho.",'2b':"A los catorce años, ya tocaba a Brams con orquesta.",'2c':"En mil novecientos treinta y nueve, la Alemania nazi y la Unión Soviética invadieron su país.",
'3a':"Hablaba tantos idiomas, que fue intérprete del general Shikórski:",'3b':"el primer ministro de Polonia, exiliado en Londres.",'3c':"Y dio más de trescientos conciertos para soldados aliados, heridos en la Segunda Guerra Mundial.",
'4a':"Los soviéticos habían deportado a Siberia a miles de polacos, que se quedaron sin hogar.",'4b':"En mil novecientos cuarenta y dos, Shikórski y Shéring fueron a México, a pedir asilo para ellos.",'4c':"La interpretación más difícil de mi vida, la llamó.",
'5a':"México dijo que sí.",'5b':"Más de mil cuatrocientos, familias y niños, encontraron refugio en Guanajuato.",'5c':"Y él se hizo mexicano.",
'6a':"En mil novecientos cincuenta y cuatro, en un hotel de la Ciudad de México,",'6b':"tocó a Baj para Ártur Rúbinstain: polaco como él, y uno de los grandes pianistas del siglo.",'6c':"Me hizo llorar, recordó Rúbinstain.",'6d':"Y lo animó a volver a los grandes escenarios.",
'7a':"Se hizo famoso.",'7b':"Y empezó a regalar sus violines.",'7c':"El Estradivárius, a Jerusalén.",'7d':"Un Guarnéri, a México.",'7e':"Otros, a sus alumnos.",
'8a':"¿Por qué?",'8b':"La posesión no es solo física, explicó.",'8c':"Sentía que seguía vibrando con quienes los tocaban.",
'9a':"¿De quién es un violín?",'9b':"¿De quien lo tiene, o de quien lo hace sonar?"}
p=PiperVoice.load('tts/es_ES-davefx-medium.onnx');R={};t=0
for k,l in L.items():
    f=f'sze/tts2/{k}.wav'
    with wave.open(f,'wb') as w: p.synthesize_wav(l,w,syn_config=SynthesisConfig(length_scale=1.02))
    with wave.open(f) as w: n=w.getnframes();sr=w.getframerate();x=np.frombuffer(w.readframes(n),'int16')/32768
    i=np.where(np.abs(x)>.02)[0];a,b=i[0]/sr,i[-1]/sr;t+=b-a;R[k]=(round(a,2),round(b,2));print(k,R[k],'')
json.dump(R,open('sze/hab2.json','w'));print('habla',round(t,1))
