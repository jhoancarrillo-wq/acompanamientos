import verovio,cv2,numpy as np,subprocess,json
L='''!!!OTL
'''
S={'G':['G3','A3','B3','C4','D4','E4','F4','G4','A4','B4','C5','D5','E5','F5','G5'],'D':['D4','E4','F4','G4','A4','B4','C5','D5','E5','F5','G5','A5','B5','A5','G5'],'A':['A3','B3','C4','D4','E4','F4','G4','A4','B4','C5','D5','E5','F5','G5','A5']}
def mus():
    ms='';n=1
    for key,sig in(('G','1s'),('D','2s'),('A','3s')):
        up=S[key];seq=up[:8]+up[6::-1]+[up[0]] if key!='G' else up+up[13::-1]+['G3','G3','G3'][:3]
        bars=[seq[i:i+4] for i in range(0,len(seq)//4*4,4)]
        ms+=f'<scoreDef keysig="{sig}"/>' if n>1 else ''
        for i,b in enumerate(bars):
            ns=''.join(f'<note pname="{x[0].lower()}" oct="{x[1]}" dur="4"/>' for x in b)
            ms+=f'<measure n="{n}" right="{"dbl" if i==len(bars)-1 else "single"}"><staff n="1"><layer n="1">{ns}</layer></staff></measure>';n+=1
    return ms.replace('right="dbl"></measure>','')
mei=f'<?xml version="1.0"?><mei xmlns="http://www.music-encoding.org/ns/mei" meiversion="5.0"><music><body><mdiv><score><scoreDef keysig="1s" meter.count="4" meter.unit="4" meter.sym="common"><staffGrp><staffDef n="1" lines="5" clef.shape="G" clef.line="2"/></staffGrp></scoreDef><section>{mus()}</section></score></mdiv></body></music></mei>'
t=verovio.toolkit();t.setOptions({'pageWidth':1500,'pageHeight':1700,'scale':52,'adjustPageHeight':False,'header':'none','footer':'none','spacingSystem':30,'pageMarginTop':60,'breaks':'auto'});t.loadData(mei);open('v3/part.svg','w').write(t.renderToSVG(1));print(t.getPageCount())
