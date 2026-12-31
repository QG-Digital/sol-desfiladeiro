# foto do elenco: python3 prova/elenco.py folha.png 371 30 "titulo" saida(.jpg/.png)...
import sys,re,glob,base64,io
from PIL import Image,ImageDraw,ImageFont
src,i0,n,tit=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
raw=''.join(open(f,encoding='utf8').read() for f in sorted(glob.glob('app/assets/leva*.js')))
nm=re.findall(r'(?m)^(?:var \w+=`)?([^|\n`]+)\|[A-Z]\|',raw);nm=nm[i0-371:][:n]
B='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
im=Image.open(src).convert('RGB');W=6;H=(n+5)//6;o=Image.new('RGB',(1800,130+H*330),(34,22,16));d=ImageDraw.Draw(o)
d.text((900,64),tit,font=ImageFont.truetype(B,58),fill=(255,200,46),anchor='mm')
bg=im.getpixel((150,40))
for i in range(n):
    x,y=i%6*300,i//6*318;c=im.crop((x,y+16,x+300,y+300));X,Y=x,120+i//6*330
    o.paste(c.resize((292,276)),(X+4,Y));f=ImageFont.truetype(B,27);d.text((X+150,Y+298),nm[i],font=f,fill=(247,236,214),anchor='mm')
for s in sys.argv[5:]:o.save(s,quality=88)
print(nm)
