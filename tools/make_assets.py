#!/usr/bin/env python3
"""Desenha print.png e demo.gif (PIL), refletindo a UI escura real."""
from PIL import Image, ImageDraw, ImageFont
import os
RAIZ=os.path.join(os.path.dirname(os.path.abspath(__file__)),"..","assets")
def fonte(s,b=False):
    for p in ["/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if b else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"]:
        if os.path.exists(p): return ImageFont.truetype(p,s)
    return ImageFont.load_default()
BG=(22, 11, 6);AC=(234, 88, 12);AC2=(245, 158, 11);TX=(245,242,238);MU=(170,165,160)
TILES=[('R$ 1.086', 'em encomendas'), ('68 un.', 'estoque total'), ('5', 'técnicas na rede'), ('2', 'feiras marcadas'), ('30', 'bancas'), ('1.550', 'visitantes esperados')]
def cena(fase=3):
    im=Image.new("RGB",(1200,750),BG);d=ImageDraw.Draw(im,"RGBA")
    for i in range(1200):
        c=tuple(int(BG[j]+(AC[j]-BG[j])*0.10*(i/1200)) for j in range(3))
        d.line([(i,0),(i,750)],fill=c)
    d.rounded_rectangle([48,40,1152,710],28,fill=(18,18,20,215),outline=AC,width=2)
    d.text((84,70),"ARA 264",font=fonte(22,True),fill=AC)
    d.text((84,104),"Artesanato em Rede",font=fonte(46,True),fill=TX)
    d.text((84,166),"Feiras, técnicas e encomendas coletivas",font=fonte(22),fill=MU)
    for k,t in enumerate(TILES):
        x=84+(k%3)*348;y=230+(k//3)*190
        if k>fase*2: continue
        d.rounded_rectangle([x,y,x+316,y+158],22,fill=(255,255,255,18),outline=(255,255,255,60))
        d.ellipse([x+24,y+24,x+72,y+72],fill=AC if k%2==0 else AC2)
        d.text((x+24,y+88),t[0],font=fonte(30,True),fill=TX)
        d.text((x+24,y+124),t[1],font=fonte(18),fill=MU)
    d.rounded_rectangle([84,640,520,682],21,fill=AC)
    d.text((112,650),"127.0.0.1:2640 · local e privado",font=fonte(19,True),fill=(10,10,10))
    return im
os.makedirs(RAIZ,exist_ok=True)
cena(3).save(os.path.join(RAIZ,"print.png"))
frames=[cena(i) for i in range(4)]+[cena(3)]*2
frames[0].save(os.path.join(RAIZ,"demo.gif"),save_all=True,append_images=frames[1:],duration=650,loop=0)
print("assets ok")
