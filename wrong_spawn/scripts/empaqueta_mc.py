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
# la aldea, los cultivos, el fuego, el humo y el Fin
T.update({'empedrado':P('cobblestone'),'musgo':P('cobblestone_mossy'),'pelado':P('stripped_oak_log'),'pelado_t':P('stripped_oak_log_top'),'puerta_ab':P('door_wood_lower'),'puerta_ar':P('door_wood_upper'),'cristal':P('glass'),'antorcha':P('torch_on'),'camino':P('grass_path_top'),'camino_l':P('grass_path_side'),'labranza':P('farmland_wet'),'trigo':P('wheat_stage_7'),'zanahoria':P('carrots_stage_3'),'heno':P('hay_block_side'),'heno_t':P('hay_block_top'),'libros':P('bookshelf'),'mesa_t':P('crafting_table_top'),'mesa_l':P('crafting_table_side'),'mesa_f':P('crafting_table_front'),'horno_l':P('furnace_side'),'horno_f':P('furnace_front_off'),'horno_t':P('furnace_top'),'ahum_l':P('smoker_side'),'ahum_f':P('smoker_front_on'),'ahum_t':P('smoker_top'),'fin':P('end_stone'),'obsidiana':P('obsidian'),'farol':P('lantern'),'oscuro':P('planks_big_oak'),'lana':P('wool_colored_white')})
for a in('feet','head'):
    for b in('top','side','end'): T['cama_%s_%s'%(a,b)]=P('bed_%s_%s'%(a,b))
for i in range(4): T['patatas%d'%i]=P('potatoes_stage_%d'%i)
for k in(0,1):
    fu=P('fire_%d'%k)
    for i in range(32): T['fuego%d_%d'%(k,i)]=fu.crop((0,i*16,16,i*16+16))
pa=img('particle/particles')
for i in range(8): T['humo%d'%i]=pa.crop((i*8,0,i*8+8,8)).resize((16,16),0)
for i in range(16): T['bola%d'%i]=pa.crop((i*8,80,i*8+8,88)).resize((16,16),0)
for k,n in {'patata':'items/potato','filete':'items/beef_cooked','gema':'items/diamond','asada':'items/potato_baked','venenosa':'items/potato_poisonous','hueso':'items/bone','polvo':'items/dye_powder_white','azada':'items/wood_hoe','casco_h':'items/iron_helmet','casco_o':'items/gold_helmet','casco_m':'items/chainmail_helmet','casco_d':'items/diamond_helmet','casco_t':'items/turtle_helmet'}.items(): T[k]=limpia(np.asarray(img(n)).astype(float))
# el casco de cuero viene en gris: se tiñe con el marron del juego lo que no lleva la marca (transparencia 3)
a=np.asarray(img('items/leather_helmet')).astype(float).copy(); m=a[...,3]>100; a[m,:3]*=np.array([160,101,64])/255; a[a[...,3]>0,3]=255; T['casco_c']=limpia(a)
# el puesto: marcos, piedra labrada, horno con la boca en una sola cara; y las particulas de abono, cariño y enfado
T.update({'marco':Image.fromarray((np.asarray(P('itemframe_background')).astype(float)*np.array([.58,.62,.70,1])).astype(np.uint8)),'abtab':P('planks_birch'),'ladrillo':P('stonebrick'),'horno_on':P('furnace_front_on')}); T['horno_on']=T['horno_on'].crop((0,0,16,16))
for k,x,y in(('estrella',16,40),('cariño',0,40),('enfado',8,40),('estrella_b',16,48)): T[k]=pa.crop((x,y,x+8,y+8)).resize((16,16),0)
# el Nether, el portal, las vias, la mansion y lo que cura a un aldeano
for i in range(20): T['lava%d'%i]=P('lava_still').crop((0,i*16,16,i*16+16)).convert('RGBA')
for i in range(32): T['portal%d'%i]=P('portal').crop((0,i*16,16,i*16+16)); T['portal%d'%i].putalpha(255)
T.update({'infierno':P('netherrack'),'luminosa':P('glowstone'),'alma':P('soul_sand'),'magma':P('magma'),'ladinf':P('nether_brick'),'carmesi':P('crimson_nylium_top'),'carmesi_l':P('crimson_nylium_side'),'negra':P('blackstone'),'cuarzo':P('quartz_block_side'),'cuarzo_t':P('quartz_block_top'),'columna':P('quartz_block_lines'),'columna_t':P('quartz_block_lines_top'),'oro':P('gold_block'),'diam':P('diamond_block'),'lana_r':P('wool_colored_red'),'lana_a':P('wool_colored_yellow'),'barrotes':P('iron_bars'),'via_z':P('rail_normal'),'via_x':P('rail_normal').rotate(90),'caldero_l':P('cauldron_side'),'caldero_d':P('cauldron_inner'),'barril_l':P('barrel_side'),'barril_t':P('barrel_top_open')})
for a in('feet','head'):  # la cama de oro: la misma cama, con la manta dorada
    for b in('top','side','end'):
        q=np.asarray(P('bed_%s_%s'%(a,b))).astype(float).copy(); m=(q[...,0]>1.5*q[...,1])&(q[...,3]>0); l=q[m,0:1]/170; q[m,:3]=np.minimum(255,l*np.array([255,205,48])); T['camao_%s_%s'%(a,b)]=Image.fromarray(q.astype(np.uint8))
for k,n in {'pocion':'items/potion_bottle_splash_weakness','manzana_o':'items/apple_golden','espada_o':'items/gold_sword','cama_i':'items/bed_red','bola_fuego':'items/fireball','cubo_lava':'items/bucket_lava','hacha':'items/iron_axe','mechero':'items/flint_and_steel'}.items(): T[k]=limpia(np.asarray(img(n)).astype(float))
# las patatas fritas no existen en el juego: dibujadas aqui, pixel a pixel, como un objeto mas
FR=['................','....a....a......','...aba..aba.a...','...abaa.abaaba..','..aabaabababa...','..babaabababba..','..babbabababba..','..oRrrrrrrrrRo..','..oRRrrrrrrRRo..','..oRRRRRRRRRRo..','..oRRRwwwwRRRo..','...oRRwwwwRRo...','...oRRRRRRRRo...','...oRRRRRRRRo...','....oooooooo....','................']
CF={'a':(255,214,92),'b':(226,164,44),'r':(120,20,18),'R':(208,44,34),'o':(110,18,16),'w':(250,240,226)}
q=np.zeros((16,16,4),np.uint8)
for j,l in enumerate(FR):
    for i,c in enumerate(l):
        if c!='.': q[j,i]=(*CF[c],255)
T['fritas']=Image.fromarray(q); q=np.zeros((16,16,4),np.uint8)
for i,(x,h) in enumerate([(3,11),(6,13),(9,10),(12,12)]): q[15-h:15,x]=(255,214,92,255); q[15-h:15,x+1]=(226,164,44,255); q[15-h,x]=(255,232,150,255)
T['palitos']=Image.fromarray(q)
capas={n:i for i,n in enumerate(T)}; tira=Image.new('RGBA',(16,16*len(T)))
for n,i in capas.items(): tira.paste(T[n].crop((0,0,16,16)),(0,16*i))
S={'sol':'environment/sun','luna':'environment/moon_phases','nubes':'environment/clouds','zombi':'entity/zombie/zombie','vaca':'entity/cow/cow_v2','creeper':'entity/creeper/creeper','esqueleto':'entity/skeleton/skeleton','arana':'entity/spider/spider','enderman':'entity/enderman/enderman','pececillo':'entity/silverfish',
 'gui':'gui/gui','iconos':'gui/icons','corazon':'ui/heart','corazon_medio':'ui/heart_half','corazon_fondo':'ui/heart_background','corazon_flash':'ui/heart_flash','hambre':'ui/hunger_full','hambre_media':'ui/hunger_half','hambre_fondo':'ui/hunger_background','xp':'ui/experiencebarempty','barra0':'ui/empty_progress_bar','barra1':'ui/filled_progress_bar','sel':'ui/selected_hotbar_slot','panel':'ui/greyBorder','diamante':'items/diamond','manzana':'items/apple','arco':'items/bow_standby','campana':'entity/bell/bell','cartel':'entity/sign','cielo_fin':'environment/end_sky',**{'casilla%d'%i:'ui/hotbar_%d'%i for i in range(9)}}
sueltas={}
for k,n in S.items():
    try:
        q=img(n)
        if k in('arana','enderman'): a=np.asarray(q).copy(); m=(a[...,3]<128)&(a[...,:3].sum(2)>30); a[m,3]=200; q=Image.fromarray(a)  # los ojos, que brillan a oscuras, vienen marcados en la transparencia
        sueltas[k]=b64(q)
    except FileNotFoundError: print('no esta',n)
# aldeanos: piel, ropa de la llanura y oficio, una encima de otra, como hace el juego
for o in['nitwit','butcher','cleric','farmer','librarian','shepherd','weaponsmith','cartographer','fletcher']:
    a=img('entity/villager2/villager'); [a.alpha_composite(img(x)) for x in('entity/villager2/biomes/biome_plains','entity/villager2/professions/'+o)]; sueltas['ald_'+o]=b64(a)
d=np.asarray(img('entity/dragon/dragon')).copy(); e=np.asarray(img('entity/dragon/dragon_eyes'))[...,3]>0; d[e,:3]=np.asarray(img('entity/dragon/dragon_eyes'))[e,:3]; d[e,3]=200; sueltas['dragon']=b64(Image.fromarray(d)) # los ojos brillan
for k,n in {'piglin':'entity/piglin/piglin','bruto':'entity/piglin/piglin_brute','ghast':'entity/ghast/ghast','ghast_d':'entity/ghast/ghast_shooting','vagoneta':'entity/minecart'}.items(): sueltas[k]=b64(img(n))
# Norm (y otro) de zombi: piel, ropa y oficio de aldeano zombi, una encima de otra
for o in('nitwit','farmer'):
    a=img('entity/zombie_villager2/zombie-villager'); [a.alpha_composite(img(x)) for x in('entity/zombie_villager2/biomes/biome-plains-zombie','entity/zombie_villager2/professions/'+o)]; sueltas['zal_'+o]=b64(a)
def modelo(f,g):
    d=json.load(open(R+'models/entity/'+f+'.geo.json'))
    if g in d: return {'w':d[g]['texturewidth'],'h':d[g]['textureheight'],'bones':d[g]['bones']}
    q=[x for x in d['minecraft:geometry'] if x['description']['identifier']==g][0]; return {'w':q['description'].get('texture_width',64),'h':q['description'].get('texture_height',64),'bones':q['bones']}
M={'zombi':modelo('zombie','geometry.zombie.v1.8'),'vaca':modelo('cow.v2','geometry.cow.v2'),'creeper':modelo('creeper','geometry.creeper.v1.8'),'esqueleto':modelo('skeleton','geometry.skeleton.v1.8'),'arana':modelo('spider','geometry.spider.v1.8'),'enderman':modelo('enderman','geometry.enderman.v1.8'),'pececillo':modelo('silverfish','geometry.silverfish'),'aldeano':modelo('villager_v2','geometry.villager_v2'),'dragon':modelo('ender_dragon','geometry.dragon')}
M.update({'piglin':modelo('piglin','geometry.piglin'),'ghast':modelo('ghast','geometry.ghast'),'vagoneta':modelo('minecart','geometry.minecart.v1.8'),'zal':modelo('zombie_villager_v2','geometry.zombie.villager_v2')})
for b in M['piglin']['bones']: # los mismos nombres de hueso que el jugador
    f=lambda n:{'rightarm':'rightArm','leftarm':'leftArm','rightleg':'rightLeg','leftleg':'leftLeg'}.get(n,n); b['name']=f(b['name']); b['parent']=f(b['parent']) if b.get('parent') else None
M['piglin']['giros']=1; M['vagoneta']['centro']=1 # giros: hay huesos torcidos de serie (las orejas); centro: las cajas giran sobre su centro
json.dump({'capas':capas,'tira':b64(tira),'img':sueltas,'modelos':M},open(B+'mc.json','w')); print('texturas de bloque',len(T),'sueltas',len(sueltas),'modelos',len(M),'json KB',os.path.getsize(B+'mc.json')//1024)
# ---- sonidos ----
HZ={1:8000,2:11000,3:11025,4:16000,5:22050,6:24000,7:32000,8:44100,9:48000}; CO=[(0,0),(60,0),(122,60),(115,52),(98,55),(0,0),(0,0)]
def fsb(f):
    d=open(f,'rb').read(); assert d[:4]==b'FSB5'; ver,ns,sh,nt,ds,modo=struct.unpack('<6I',d[4:28]); assert modo in(2,16),modo; p=60 if ver==1 else 64; raw=struct.unpack('<Q',d[p:p+8])[0]; hz=HZ.get(raw>>1&15,44100); ch=[1,2,6,8][raw>>5&3]; n=raw>>34; q=p+8; mas=raw&1
    while mas:
        e=struct.unpack('<I',d[q:q+4])[0]; mas=e&1; t=e>>25; z=e>>1&0xffffff; q+=4
        if t==1: ch=d[q]
        if t==2: hz=struct.unpack('<I',d[q:q+4])[0]
        q+=z
    D=d[p+sh+nt:]; o=[[] for _ in range(ch)]
    if modo==2: y=np.frombuffer(D[:n*ch*2],'<i2').reshape(-1,ch).mean(1)/32768; return y,hz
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
Q=[l for g in ['mob/zombie/say?','mob/zombie/hurt1','mob/zombie/step1','mob/zombie/wood1','mob/cow/say?','mob/cow/step1','mob/skeleton/say?','mob/creeper/say?','mob/spider/say?','mob/endermen/idle?','mob/endermen/portal*','mob/silverfish/say?','mob/silverfish/step?','dig/wood?','dig/grass?','dig/gravel?','step/grass?','step/gravel?','step/wood?','random/pop','random/toast','random/click','random/levelup','random/orb','random/break','random/wood_click','random/fuse','random/chest*','random/door*','random/eat?','damage/*','use/*','mob/villager/*','mob/enderdragon/*','random/explode?','fire/*','block/bell/*','item/bonemeal/*','block/itemframe/*','block/composter/*','block/furnace/*','random/fizz','random/pop2','mob/zombie/hurt?','dig/stone?','dig/bone_block?','step/stone?','random/burp','mob/spider/step?','random/glass?','mob/piglin/*','mob/ghast/moan?','mob/ghast/scream?','mob/ghast/charge','mob/ghast/fireball4','mob/zombie_villager/*','mob/zombie/remedy','mob/zombie/unfect','portal/*','minecart/*','liquid/lava*','ambient/weather/*','random/splash','random/anvil_use','random/drink','random/bow','random/fuse','dig/cloth?','dig/snow?'] for l in sorted(glob.glob(R+'sounds/'+g+'.fsb'))]; n=0; mal=[]
for f in Q:
    o=B+'mc_sonidos/'+os.path.relpath(f,R+'sounds')[:-4].replace('/','_')+'.wav'
    if os.path.exists(o): n+=1; continue
    try: y,hz=fsb(f); g=gcd(48000,hz); sf_.write(o,resample_poly(y,48000//g,hz//g),48000); n+=1
    except Exception as e: mal.append((f[-30:],repr(e)[:80]))
print('sonidos',n,'fallos',mal[:5],len(mal))
