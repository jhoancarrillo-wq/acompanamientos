import re,sys
from mez import V
H=open('../subs.py').read();H=H[H.index("H='''")+5:];H=H[:H.index("'''")]
R=dict(l.split() for l in '''1a .24-2.36
1b .26-4.40
1c .26-1.14
2a .26-5.38
2b .23-2.99
2c .24-1.21
3a .25-1.95
4a .26-2.33
5a .28-5.07
6a .27-4.95
6b .25-4.44
6c .22-2.56
6d .25-1.43
7a .26-4.11
7b .26-1.86
8a .24-2.48
8b .25-2.63
8c .27-1.50
8d .25-2.45
9a .22-1.75
9b .27-1.65'''.split('\n'))
T={'1a':['*Julio de 1945.*'],'1b':['En *Bergen-Belsen*, un campo|de concentración','recién liberado,|un violinista sale a tocar.'],'1c':['Se llama *Yehudi*.'],
'2a':['Antes de que naciera,|en *Nueva York*,','una casera presumió|ante sus padres','de no aceptar judíos.'],'2b':['Su madre decidió que el niño','llevaría esa palabra|por nombre.'],'2c':['*«Yehudi»*: judío.'],
'3a':['A los doce años|deslumbró en *Berlín*.'],'4a':['Cuatro años después,|los nazis tomaron el poder.'],'5a':['No volvió a Alemania|hasta *julio de 1945*,','para tocar ante|los supervivientes.'],
'6a':['Entre el público estaba|*Anita Lasker*,','violonchelista de la|orquesta de Auschwitz.'],'6b':['«¿Quién habría creído|que el campo de Belsen','oiría tocar a|*Yehudi Menuhin*?», escribió.'],'6c':['Aunque quien la dejó|hipnotizada fue el pianista.'],'6d':['Era *Benjamin Britten*.'],
'7a':['En *1947* tocó en *Berlín*,','también para los alemanes.'],'7b':['Muchos supervivientes|lo boicotearon.'],'8a':['Al día siguiente fue a verlos,|sin su violín.'],'8b':['«El *amor*, y no el odio,|curará el mundo», les dijo.'],'8c':['Uno de ellos respondió:'],'8d':['«Usted y nosotros no tenemos|un *idioma en común*».'],
'9a':['¿Es la música|un *idioma universal*?'],'9b':['Se llamaba *Yehudi Menuhin*.']}
num={'1945':'mil novecientos cuarenta y cinco','1947':'mil novecientos cuarenta y siete'};W=[]
for k in sorted(T,key=lambda k:V[k]):
    a,b=map(float,R[k].split('-'));L=[len(re.sub(r'\d{4}',lambda m:num[m[0]],re.sub(r'[*|«».,¿?]','',x))) for x in T[k]];q=a
    for x,l in zip(T[k],L): e=q+(b-a)*l/sum(L);W.append([V[k]+q-.06,V[k]+e+.02,x,k]);q=e
for i,w in enumerate(W): w[1]=min(w[1]+.45,(W[i+1][0] if i+1<len(W) else 99)-.02)
def f(t): ms=round(t*1000);return f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}'
open('out.srt','w').write('\n'.join(f"{n}\n{f(a)} --> {f(b)}\n{x.replace('*','').replace('|',chr(10))}\n" for n,(a,b,x,k) in enumerate(W,1)))
g=lambda t:f'{int(t//3600)}:{int(t//60%60):02}:{t%60:05.2f}'
def ev(a,b,x):
    x=x.replace('|','\\N');x=re.sub(r'\*(.+?)\*',r'{\\c&H6BC4F2&}\1{\\c&HE6F2FA&}',x);return f'Dialogue: 0,{g(a)},{g(b)},S,,0,0,0,,{{\\fad(110,90)\\blur0.6}}{x}'
# la pregunta y el nombre finales ya son títulos en pantalla: no se duplican en el subtítulo incrustado
open('out.ass','w').write(H+'\n'.join(ev(a,b,x) for a,b,x,k in W if k not in('9a','9b'))+'\n')
for w in W: print(round(w[0],2),round(w[1],2),w[2],round(len(w[2])/(w[1]-w[0]),1))
