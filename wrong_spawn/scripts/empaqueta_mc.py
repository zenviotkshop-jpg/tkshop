"""Prepara los archivos oficiales de Minecraft para el motor: build/mc.json (texturas ya teñidas con el color de la llanura, modelos e interfaz) y build/mc_sonidos/*.wav
   Los sonidos vienen en bancos FSB5 de FMOD con compresion FADPCM; se descodifican aqui."""
import os,json,glob,base64,io,struct,sys; import numpy as np; from PIL import Image
AQ=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); R=os.environ.get('MC_DIR','/home/user/mojang/bedrock-samples')+'/resource_pack/'; B=AQ+'/build/'; os.makedirs(B+'mc_sonidos',exist_ok=True)
def img(n):
    for e in('.png','.tga'):
        if os.path.exists(R+'textures/'+n+e): return Image.open(R+'textures/'+n+e).convert('RGBA')
    raise FileNotFoundError(n)
def b64(im): f=io.BytesIO(); im.save(f,'PNG'); return base64.b64encode(f.getvalue()).decode()
# color de la hierba y de las hojas en la llanura: temperatura .8, lluvia .4, sacado del mapa de color oficial
def tinte(n,t=.8,d=.4): c=img('colormap/'+n).getpixel((int((1-t)*255),int((1-d*t)*255))); return np.array(c[:3])/255
HI,HO=tinte('grass'),tinte('foliage'); print('hierba',(HI*255).round(),'hojas',(HO*255).round())
def tine(im,c): a=np.asarray(im).astype(float); a[...,:3]*=c; return a
def limpia(a):
    """los pixeles transparentes cogen el color medio, para que de lejos no salga un borde negro"""
    m=a[...,3]>127; a[...,3]=np.where(m,255,0)
    if (~m).any() and m.any(): a[~m,:3]=a[m][:,:3].mean(0)
    return Image.fromarray(a.clip(0,255).astype(np.uint8))
def lado():
    a=np.asarray(img('blocks/grass_side')).astype(float); d=np.asarray(img('blocks/dirt')).astype(float); m=a[...,3:]>127; o=np.where(m,a*np.append(HI,1),d); o[...,3]=255; return Image.fromarray(o.astype(np.uint8))
P=lambda n:img('blocks/'+n)
T={'piedra':P('stone'),'tierra':P('dirt'),'cesped':limpia(tine(P('grass_top'),HI)),'cesped_lado':lado(),'tronco':P('log_oak'),'tronco_tapa':P('log_oak_top'),'hoja':limpia(tine(P('leaves_oak'),HO)),
 'abedul':P('log_birch'),'abedul_tapa':P('log_birch_top'),'hoja_ab':limpia(tine(P('leaves_birch'),np.array([128,167,85])/255)),'arena':P('sand'),'grava':P('gravel'),'tablon':P('planks_oak'),
 'hierba':limpia(tine(P('tallgrass'),HI)),'alta_b':limpia(tine(P('double_plant_grass_bottom'),HI)),'alta_a':limpia(tine(P('double_plant_grass_top'),HI)),'amapola':limpia(np.asarray(P('flower_rose')).astype(float)),'diente':limpia(np.asarray(P('flower_dandelion')).astype(float)),'aciano':limpia(np.asarray(P('flower_cornflower')).astype(float)),'margarita':limpia(np.asarray(P('flower_oxeye_daisy')).astype(float))}
for i in range(10): T['rotura%d'%i]=img('environment/destroy_stage_%d'%i)
ag=P('water_still_grey') if glob.glob(R+'textures/blocks/water_still_grey.*') else P('water_still'); W=np.array([0x3f,0x76,0xe4])/255
for i in range(16): T['agua%d'%i]=Image.fromarray(np.dstack([(np.asarray(ag.crop((0,(i*2)*16%ag.height,16,(i*2)*16%ag.height+16)).convert('RGB')).astype(float)*W).clip(0,255),np.full((16,16),180.)]).astype(np.uint8))
capas={n:i for i,n in enumerate(T)}; tira=Image.new('RGBA',(16,16*len(T)))
for n,i in capas.items(): tira.paste(T[n].crop((0,0,16,16)),(0,16*i))
S={'sol':'environment/sun','luna':'environment/moon_phases','nubes':'environment/clouds','zombi':'entity/zombie/zombie','vaca':'entity/cow/cow_v2','creeper':'entity/creeper/creeper','esqueleto':'entity/skeleton/skeleton','arana':'entity/spider/spider','enderman':'entity/enderman/enderman','pececillo':'entity/silverfish',
 'gui':'gui/gui','iconos':'gui/icons','corazon':'ui/heart','corazon_medio':'ui/heart_half','corazon_fondo':'ui/heart_background','corazon_flash':'ui/heart_flash','hambre':'ui/hunger_full','hambre_media':'ui/hunger_half','hambre_fondo':'ui/hunger_background','xp':'ui/experiencebarempty','barra0':'ui/empty_progress_bar','barra1':'ui/filled_progress_bar','sel':'ui/selected_hotbar_slot','panel':'ui/greyBorder','diamante':'items/diamond','manzana':'items/apple','arco':'items/bow_standby',**{'casilla%d'%i:'ui/hotbar_%d'%i for i in range(9)}}
sueltas={}
for k,n in S.items():
    try:
        q=img(n)
        if k in('arana','enderman'): a=np.asarray(q).copy(); m=(a[...,3]<128)&(a[...,:3].sum(2)>30); a[m,3]=200; q=Image.fromarray(a)  # los ojos, que brillan a oscuras, vienen marcados en la transparencia
        sueltas[k]=b64(q)
    except FileNotFoundError: print('no esta',n)
def modelo(f,g):
    d=json.load(open(R+'models/entity/'+f+'.geo.json'))
    if g in d: return {'w':d[g]['texturewidth'],'h':d[g]['textureheight'],'bones':d[g]['bones']}
    q=[x for x in d['minecraft:geometry'] if x['description']['identifier']==g][0]; return {'w':q['description']['texture_width'],'h':q['description']['texture_height'],'bones':q['bones']}
M={'zombi':modelo('zombie','geometry.zombie.v1.8'),'vaca':modelo('cow.v2','geometry.cow.v2'),'creeper':modelo('creeper','geometry.creeper.v1.8'),'esqueleto':modelo('skeleton','geometry.skeleton.v1.8'),'arana':modelo('spider','geometry.spider.v1.8'),'enderman':modelo('enderman','geometry.enderman.v1.8'),'pececillo':modelo('silverfish','geometry.silverfish')}
json.dump({'capas':capas,'tira':b64(tira),'img':sueltas,'modelos':M},open(B+'mc.json','w')); print('texturas de bloque',len(T),'sueltas',len(sueltas),'modelos',len(M),'json KB',os.path.getsize(B+'mc.json')//1024)
# ---- sonidos ----
HZ={1:8000,2:11000,3:11025,4:16000,5:22050,6:24000,7:32000,8:44100,9:48000}; CO=[(0,0),(60,0),(122,60),(115,52),(98,55),(0,0),(0,0)]
def fsb(f):
    d=open(f,'rb').read(); assert d[:4]==b'FSB5'; ver,ns,sh,nt,ds,modo=struct.unpack('<6I',d[4:28]); assert modo==16,modo; p=60 if ver==1 else 64; raw=struct.unpack('<Q',d[p:p+8])[0]; hz=HZ.get(raw>>1&15,44100); ch=[1,2,6,8][raw>>5&3]; n=raw>>34; q=p+8; mas=raw&1
    while mas:
        e=struct.unpack('<I',d[q:q+4])[0]; mas=e&1; t=e>>25; z=e>>1&0xffffff; q+=4
        if t==1: ch=d[q]
        if t==2: hz=struct.unpack('<I',d[q:q+4])[0]
        q+=z
    D=d[p+sh+nt:]; o=[[] for _ in range(ch)]
    for b in range(len(D)//0x8c):
        F=D[b*0x8c:(b+1)*0x8c]; c,s=struct.unpack('<2I',F[:8]); h1,h2=struct.unpack('<2h',F[8:12]); sal=o[b%ch]; N=struct.unpack('<32I',F[12:])
        for i in range(8):
            k1,k2=CO[(c>>i*4&15)%7]; sf=22-(s>>i*4&15)
            for j in range(4):
                w=N[i*4+j]
                for k in range(8):
                    v=w>>k*4&15; v=((v-16 if v>7 else v)<<28)>>sf; v=(v-h2*k2+h1*k1)>>6; v=max(-32768,min(32767,v)); sal.append(v); h2=h1; h1=v
    y=np.array([x[:n] for x in o],float).mean(0)/32768; return y,hz
import soundfile as sf_; from scipy.signal import resample_poly; from math import gcd
Q=[l for g in ['mob/zombie/say?','mob/zombie/hurt1','mob/zombie/step1','mob/zombie/wood1','mob/cow/say?','mob/cow/step1','mob/skeleton/say?','mob/creeper/say?','mob/spider/say?','mob/endermen/idle?','mob/endermen/portal*','mob/silverfish/say?','mob/silverfish/step?','dig/wood?','dig/grass?','dig/gravel?','step/grass?','step/gravel?','step/wood?','random/pop','random/toast','random/click','random/levelup','random/orb','random/break','random/wood_click','random/fuse','random/chest*','random/door*','random/eat?','damage/*','use/*'] for l in sorted(glob.glob(R+'sounds/'+g+'.fsb'))]; n=0; mal=[]
for f in Q:
    o=B+'mc_sonidos/'+os.path.relpath(f,R+'sounds')[:-4].replace('/','_')+'.wav'
    if os.path.exists(o): n+=1; continue
    try: y,hz=fsb(f); g=gcd(48000,hz); sf_.write(o,resample_poly(y,48000//g,hz//g),48000); n+=1
    except Exception as e: mal.append((f[-30:],repr(e)[:80]))
print('sonidos',n,'fallos',mal[:5],len(mal))
