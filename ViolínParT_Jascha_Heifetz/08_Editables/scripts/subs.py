import re,json
from mez import V
H=open('../subs.py').read();H=H[H.index("H='''")+5:];H=H[:H.index("'''")];R=json.load(open('hab.json'))
T={'1a':['*Jascha Heifetz* llenaba','los mejores|*teatros del mundo*.'],'1b':['Pero una de las mejores','actuaciones de su vida,|decía él,','tuvo *un solo espectador*.'],
'2a':['Nació en *1901* en *Vilna*,','hoy capital de Lituania.'],'2b':['A los *ocho años*','tocó en público el concierto|de *Mendelssohn*.'],
'3a':['En *1917*, en plena|*Revolución rusa*,','su familia emigró|a Estados Unidos.'],'3b':['Ese otoño, con *dieciséis años*,','debutó en el *Carnegie Hall*|de Nueva York.'],
'4a':['En un palco, el violinista|*Mischa Elman*','se secó la frente:','«Hace bastante calor».'],'4b':['A su lado, el pianista','*Leopold Godowsky* le contestó:'],'4c':['«Para los violinistas, quizá.','Para los pianistas, *no*».'],
'5a':['En la *Segunda Guerra Mundial*,','ya ciudadano estadounidense,','dio más de|*trescientos conciertos*','para las tropas aliadas.'],'5b':['A veces, subido|a un *camión*.'],
'6a':['En *Italia*, en *1944*,','unos aviones alemanes|interrumpieron','el *Ave Maria* de Schubert.'],'6b':['Un soldado le quitó el violín','y corrió a *esconderlo*.'],'6c':['«¡A este violín no puede|pasarle nada!»'],'6d':['«Supongo que vale más que yo»,','bromeó Heifetz.'],
'7a':['Otra vez, por una|*tormenta tropical*,','solo acudió *un soldado*.'],'7b':['Se sentó lejos,|en la *última fila*.'],'7c':['Heifetz no suspendió|el recital.'],'7d':['*Tocó para él*.'],
'8a':['Años después, dijo que aquella','había sido una de sus|*mejores actuaciones*.'],'9a':['¿Cuánta gente hace falta','para que un concierto|*valga la pena*?']}
num={'1901':'mil novecientos uno','1917':'mil novecientos diecisiete','1944':'mil novecientos cuarenta y cuatro'};W=[]
for k in sorted(T,key=lambda k:V[k]):
    a,b=R[k];L=[len(re.sub(r'\d{4}',lambda m:num[m[0]],re.sub(r'[*|«».,:¿?¡!]','',x))) for x in T[k]];q=a
    for x,l in zip(T[k],L): e=q+(b-a)*l/sum(L);W.append([V[k]+q-.06,V[k]+e+.02,x,k]);q=e
for i,w in enumerate(W): w[1]=min(w[1]+.45,(W[i+1][0] if i+1<len(W) else 99)-.02)
def f(t): ms=round(t*1000);return f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}'
open('out.srt','w').write('\n'.join(f"{n}\n{f(a)} --> {f(b)}\n{x.replace('*','').replace('|',chr(10))}\n" for n,(a,b,x,k) in enumerate(W,1)))
g=lambda t:f'{int(t//3600)}:{int(t//60%60):02}:{t%60:05.2f}'
def ev(a,b,x):
    x=x.replace('|','\\N');x=re.sub(r'\*(.+?)\*',r'{\\c&H6BC4F2&}\1{\\c&HE6F2FA&}',x);return f'Dialogue: 0,{g(a)},{g(b)},S,,0,0,0,,{{\\fad(110,90)\\blur0.6}}{x}'
# la cita del soldado y «¿Cuánta gente hace falta» ya están escritas en la imagen
pos=lambda x:('{\\an5\\pos(540,1420)\\fad' if 'valga' in x else '{\\fad')
open('out.ass','w').write(H+'\n'.join(ev(a,b,x).replace('{\\fad',pos(x)) for a,b,x,k in W if k!='6c' and '¿Cuánta' not in x)+'\n')
for w in W: print(round(w[0],2),round(w[1],2),w[2],round(len(w[2])/(w[1]-w[0]),1))
