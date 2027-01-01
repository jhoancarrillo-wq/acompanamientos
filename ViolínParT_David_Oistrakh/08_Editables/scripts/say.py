import sys,wave,re
from piper import PiperVoice,SynthesisConfig
L=["Leningrado, mil novecientos cuarenta y tres. Suena la alarma aérea en mitad de un concierto. Y el violinista no deja de tocar.",
"Su historia había comenzado en Odesa, en mil novecientos ocho, cuando todavía existía el Imperio ruso.",
"A los cinco años ya estudiaba violín con el maestro Piotr Stoliarski.",
"En mil novecientos diecisiete, la Revolución rusa puso fin al mundo en el que había nacido.",
"Veinte años después, en Bruselas, ganó el primer premio del Concurso Eyén Isaí. Y en mil novecientos treinta y nueve estrenó el concierto que Nicolái Miaskovski le dedicó.",
"Pero en mil novecientos cuarenta y uno, la Alemania nazi invadió la Unión Soviética. Y Leningrado quedó sitiada.",
"Óistraj voló de noche a la ciudad cercada. Tocaba a Chaicovski cuando sonó la sirena.","Nadie se levantó siquiera, contaría después. Y toqué el concierto hasta el final.",
"Porque hay momentos en los que hacer música también es una forma de resistencia. Su nombre era David Óistraj."]
v,ls,out=sys.argv[1],float(sys.argv[2]),sys.argv[3]
p=PiperVoice.load(f'tts/{v}.onnx');t=0
for i,l in enumerate(L,1):
    f=f'tts/{out}_{i}.wav'
    with wave.open(f,'wb') as w: p.synthesize_wav(l,w,syn_config=SynthesisConfig(length_scale=ls))
    with wave.open(f) as w: d=w.getnframes()/w.getframerate()
    t+=d;print(v,i,round(d,2))
print(v,'TOTAL',round(t,1))
