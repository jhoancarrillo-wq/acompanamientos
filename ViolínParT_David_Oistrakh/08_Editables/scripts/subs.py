import re
V={1:.8,2:10.4,3:17.4,4:22.2,5:28.5,6:39.2,7:46.4,8:53.9,9:60.8}
# (voz, inicio, fin de la cláusula, [trozos]); | = salto de línea; *..* = destacado
C=[(1,.28,2.70,["*Leningrado, 1943.*"]),(1,3.21,5.80,["Suena la alarma aérea","en mitad de un concierto."]),(1,6.43,8.22,["Y el violinista|no deja de tocar."]),
(2,.26,2.07,["Su historia había comenzado"]),(2,2.24,3.37,["en *Odesa*, en *1908*,"]),(2,3.57,5.54,["cuando todavía existía|el Imperio ruso."]),
(3,.26,3.63,["A los cinco años|ya estudiaba violín","con el maestro|*Piotr Stoliarski*."]),
(4,.30,1.91,["En *1917*, la"]),(4,2.17,5.36,["*Revolución rusa* puso fin","al mundo en el que había nacido."]),
(5,.29,3.73,["Veinte años después,|en *Bruselas*,","ganó el primer premio|del *Concurso Eugène Ysaÿe*."]),(5,4.34,9.29,["Y en *1939* estrenó el concierto","que *Nikolái Miaskovski*|le dedicó."]),
(6,.26,2.22,["Pero en *1941*,"]),(6,2.32,4.50,["la Alemania nazi invadió|la Unión Soviética."]),(6,5.05,6.42,["Y Leningrado|quedó sitiada."]),
(7,.27,2.33,["*Oistrakh* voló de noche|a la ciudad cercada."]),(7,2.88,4.99,["Tocaba a *Chaikovski*|cuando sonó la sirena."]),
(8,.28,2.44,["«Nadie se levantó siquiera»,|contaría después."]),(8,3.03,4.64,["«Y toqué el concierto|hasta el final»."]),
(9,.27,3.73,["Porque hay momentos|en los que hacer música","también es una forma|de *resistencia*."]),(9,4.29,5.75,["Su nombre era|*David Oistrakh*."])]
W=[]
for v,a,b,T in C:
    L=[len(re.sub(r'\d{4}',lambda m:{'1943':'mil novecientos cuarenta y tres','1908':'mil novecientos ocho','1917':'mil novecientos diecisiete','1939':'mil novecientos treinta y nueve','1941':'mil novecientos cuarenta y uno'}[m[0]],re.sub(r'[*|«».,]','',x))) for x in T];s=a;tot=sum(L)
    for x,l in zip(T,L): e=s+(b-a)*l/tot;W.append([V[v]+s-.06,V[v]+e+.02,x]);s=e
for i,w in enumerate(W):
    nx=W[i+1][0] if i+1<len(W) else 99
    w[1]=min(w[1]+.45,nx-.02)
# 4: 'En 1917, la' se une a la frase siguiente para leerse bien
i=next(k for k,w in enumerate(W) if w[2].startswith('En *1917'));W[i+1]=[W[i][0],W[i+1][1],'En *1917*, la *Revolución rusa*|puso fin'];del W[i]
def f(t,s=','): ms=round(t*1000);return f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02}{s}{ms%1000:03}'
open('out.srt','w').write('\n'.join(f"{n}\n{f(a)} --> {f(b)}\n{x.replace('*','').replace('|',chr(10))}\n" for n,(a,b,x) in enumerate(W,1)))
g=lambda t:f'{int(t//3600)}:{int(t//60%60):02}:{t%60:05.2f}'
H='''[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 2
ScaledBorderAndShadow: yes
YCbCr Matrix: TV.709

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: S,Libre Franklin,62,&H00E6F2FA,&H0,&H00100C0A,&H78000000,-1,0,0,0,100,100,0,0,1,4.5,2.5,2,110,110,352,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
'''
def ev(a,b,x):
    x=x.replace('|','\\N');x=re.sub(r'\*(.+?)\*',r'{\\c&H6BC4F2&}\1{\\c&HE6F2FA&}',x);return f'Dialogue: 0,{g(a)},{g(b)},S,,0,0,0,,{{\\fad(110,90)\\blur0.6}}{x}'
# el nombre final ya aparece como título: el subtítulo incrustado se retira para no duplicarlo
open('out.ass','w').write(H+'\n'.join(ev(a,min(b,65.5) if 'David' in x else b,'Su nombre era' if 'David' in x else x) for a,b,x in W)+'\n')
for w in W: print(round(w[0],2),round(w[1],2),w[2],round(len(w[2])/(w[1]-w[0]),1),'car/s')
