import re,json
from mez import V
H=open('../subs.py').read();H=H[H.index("H='''")+5:];H=H[:H.index("'''")];R=json.load(open('hab.json'))
T={'1a':['*Henryk Szeryng* tenía|un *Stradivarius*','de cuarenta mil dólares.'],'1b':['Y lo *regaló*.'],
'2a':['Nació en *Polonia* en *1918*.'],'2b':['A los catorce años|ya tocaba a *Brahms*','con orquesta.'],'2c':['Seis años después|llegó la guerra.'],
'3a':['Hablaba tantos idiomas|que el general *Sikorski*','lo hizo su *intérprete*.'],'3b':['Y dio más de|*trescientos conciertos*','para soldados heridos.'],
'4a':['En *1942* fueron a *México*','a pedir asilo para|miles de polacos.'],'4b':['«La interpretación|más difícil de mi vida»,','la llamó.'],
'5a':['*México* dijo que sí.'],'5b':['Más de mil cuatrocientos','encontraron refugio|en *Guanajuato*.'],'5c':['Y él se hizo *mexicano*.'],
'6a':['En *1954*, *Arthur Rubinstein*','lo oyó tocar a *Bach*.'],'6b':['«Me hizo llorar», recordó.'],'6c':['Y lo animó a volver|a los grandes escenarios.'],
'7a':['Se hizo famoso.'],'7b':['Y empezó a *regalar*|sus violines.'],'7c':['El *Stradivarius*,|a *Jerusalén*.'],'7d':['Un *Guarneri*, a *México*.'],'7e':['Otros, a sus alumnos.'],
'8a':['¿Por qué?'],'8b':['«La *posesión*|no es solo física», explicó.'],'8c':['Sentía que seguía *vibrando*|con quienes los tocaban.'],
'9a':['¿De quién es un *violín*?'],'9b':['¿De quien *lo tiene*','o de quien|*lo hace sonar*?']}
num={'1918':'mil novecientos dieciocho','1942':'mil novecientos cuarenta y dos','1954':'mil novecientos cincuenta y cuatro'};W=[]
for k in sorted(T,key=lambda k:V[k]):
    a,b=R[k];L=[len(re.sub(r'\d{4}',lambda m:num[m[0]],re.sub(r'[*|«».,¿?]','',x))) for x in T[k]];q=a
    for x,l in zip(T[k],L): e=q+(b-a)*l/sum(L);W.append([V[k]+q-.06,V[k]+e+.02,x,k]);q=e
for i,w in enumerate(W): w[1]=min(w[1]+.45,(W[i+1][0] if i+1<len(W) else 99)-.02)
def f(t): ms=round(t*1000);return f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}'
open('out.srt','w').write('\n'.join(f"{n}\n{f(a)} --> {f(b)}\n{x.replace('*','').replace('|',chr(10))}\n" for n,(a,b,x,k) in enumerate(W,1)))
g=lambda t:f'{int(t//3600)}:{int(t//60%60):02}:{t%60:05.2f}'
def ev(a,b,x):
    x=x.replace('|','\\N');x=re.sub(r'\*(.+?)\*',r'{\\c&H6BC4F2&}\1{\\c&HE6F2FA&}',x);return f'Dialogue: 0,{g(a)},{g(b)},S,,0,0,0,,{{\\fad(110,90)\\blur0.6}}{x}'
# «¿De quién es un violín?» ya es título en pantalla
open('out.ass','w').write(H+'\n'.join(ev(a,b,x).replace('{\\fad','{\\an5\\pos(540,1392)\\fad',k=='9b') for a,b,x,k in W if k!='9a')+'\n')
for w in W: print(round(w[0],2),round(w[1],2),w[2],round(len(w[2])/(w[1]-w[0]),1))
