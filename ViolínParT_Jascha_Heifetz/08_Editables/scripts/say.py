import wave,numpy as np,json
from piper import PiperVoice,SynthesisConfig
L={'1a':"Yásha Jáifets llenaba los mejores teatros del mundo.",'1b':"Pero una de las mejores actuaciones de su vida, decía él, tuvo un solo espectador.",
'2a':"Nació en mil novecientos uno en Vilna, hoy capital de Lituania.",'2b':"A los ocho años, tocó en público el concierto de Méndelson.",
'3a':"En mil novecientos diecisiete, en plena Revolución rusa, su familia emigró a Estados Unidos.",'3b':"Ese otoño, con dieciséis años, debutó en el Cárnegui Jol de Nueva York.",
'4a':"En un palco, el violinista Misha Élman se secó la frente: Hace bastante calor.",'4b':"A su lado, el pianista Leopold Godovski le contestó:",'4c':"Para los violinistas, quizá. Para los pianistas, no.",
'5a':"En la Segunda Guerra Mundial, ya ciudadano estadounidense, dio más de trescientos conciertos para las tropas aliadas.",'5b':"A veces, subido a un camión.",
'6a':"En Italia, en mil novecientos cuarenta y cuatro, unos aviones alemanes interrumpieron el Ave María de Shúbert.",'6b':"Un soldado le quitó el violín, y corrió a esconderlo.",'6c':"A este violín no puede pasarle nada.",'6d':"Supongo que vale más que yo, bromeó Jáifets.",
'7a':"Otra vez, por una tormenta tropical, solo acudió un soldado.",'7b':"Se sentó lejos, en la última fila.",'7c':"Jáifets no suspendió el recital.",'7d':"Tocó para él.",
'8a':"Años después, dijo que aquella había sido una de sus mejores actuaciones.",
'9a':"¿Cuánta gente hace falta, para que un concierto valga la pena?"}
p=PiperVoice.load('tts/es_ES-davefx-medium.onnx');R={};t=0
for k,l in L.items():
    f=f'hei/tts/{k}.wav'
    with wave.open(f,'wb') as w: p.synthesize_wav(l,w,syn_config=SynthesisConfig(length_scale=1.02))
    with wave.open(f) as w: n=w.getnframes();sr=w.getframerate();x=np.frombuffer(w.readframes(n),'int16')/32768
    i=np.where(np.abs(x)>.02)[0];a,b=i[0]/sr,i[-1]/sr;t+=b-a;R[k]=(round(a,2),round(b,2));print(k,R[k],'')
json.dump(R,open('hei/hab.json','w'));print('habla',round(t,1))
