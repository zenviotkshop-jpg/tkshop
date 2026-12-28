"""Voces a prueba para el video 1. De cada papel: lo que dice en la prueba y las opciones (letra, nombre corto para el canal, descripcion para el modelo, tono medio esperado en Hz, sexo).
La descripcion va en chino porque es la que mejor obedece el modelo. Son gargantas inventadas: ninguna imita a una persona ni a una voz del juego."""
EN='说地道的美式英语，发音自然清晰，吐字清楚，像动画电影的专业配音演员，情绪真实，不要播音腔。'
CASTING={
 'narrador':dict(titulo='THE NARRATOR',es='El narrador: cuenta los 13 minutos',dice="You wake up with nothing. No shoes. No money. And the sun... is a square. Your first house is two blocks of dirt. You forgot the door. By Friday, you own the village. By Saturday... you've lost it all.",ops=[
  ('A','Joven y cercano',  '二十五岁的年轻男性旁白，声音温暖、干净、亲切，带一点坏笑，像跟好朋友讲一个不可思议的故事，节奏快，短句有力。',(95,190),'h'),
  ('B','Seco y con humor', '三十五岁的男性旁白，低沉、冷静、一本正经地讲笑话，冷幽默，语气平静但很有戏，节奏干脆。',(75,145),'h'),
  ('C','Mujer, cálida',    '三十岁的女性旁白，声音温暖、柔和又俏皮，像睡前讲故事，充满好奇，情感细腻，节奏明快。',(155,270),'m'),
  ('D','Con mucha energía','二十二岁的男性，充满活力，激动、夸张、表情丰富，像讲冒险故事停不下来，语速快，重点词突出。',(110,230),'h'),
  ('E','Mayor y sabio',    '六十五岁的男性旁白，声音深沉、浑厚、慈祥，略带沙哑，像一位讲传说的老爷爷，温暖而有分量，节奏不拖沓。',(65,145),'h')]),
 'chico':dict(titulo='THE BOY',es='El chico del pijama: el protagonista',dice="Wait. Wait, wait, wait. Why is the sun a square? ...Okay. Twenty-six potatoes, one diamond. That's my final offer! ...Norm? Norm! Somebody open the gate!",ops=[
  ('A','Nervioso y gracioso','十七岁的男生，声音清亮，紧张、慌张、好笑，容易大惊小怪，但很善良。年轻男声，不要女声，不要童声。',(115,260),'h'),
  ('B','Dormido y sarcástico','十九岁的男生，声音略带沙哑，刚睡醒的感觉，懒洋洋，爱讽刺，后来着急起来。年轻男声。',(90,200),'h'),
  ('C','Más niño',          '十五岁的男高中生，已经变声，年轻男声，中音，声音清澈、好奇、真诚，像小弟弟一样天真，但不尖细。不要女声，不要童声，不要尖叫。',(135,275),'h'),
  ('D','Optimista',         '二十三岁的年轻男性，男中低音，声音放松、温和、带笑意，乐观又有点傻气，说话随意，像邻家大哥。低沉的成年男声，不要女声，不要童声，不要尖叫，音调偏低。',(95,215),'h')]),
 'norm':dict(titulo='NORM',es='Norm, el aldeano amigo: en el vídeo solo gruñe y, al final, dice «Potato»',dice="Hmm. Hmm, hmm. Hmmmm... Potato. Good potato. Hmm! My friend. Take the potato.",ops=[
  ('A','Grandullón tierno', '五十岁的高大胖男人，男低音，声音非常低沉、浑厚、缓慢，鼻音重，温柔又笨拙，像温和的巨人。必须是低沉的成熟男声，不要女声，不要童声，音调很低。',(55,150),'h'),
  ('B','Viejecito tímido',  '七十五岁的老头，男声，声音沙哑、干瘪、略带颤抖，鼻音，害羞、胆小又可爱，说话很轻。老年男声，不要女声，不要童声，不要尖细。',(90,240),'h'),
  ('C','Gruñón de buen corazón','动画片里爱抱怨的中年村民，男声，喉音粗哑，低声嘟囔，嘴硬心软。',(70,170),'h'),
  ('D','Joven y despistado','二十五岁的年轻男村民，男中音，声音柔软、憨厚，鼻音，反应慢半拍，呆呆的，天真可爱。年轻成年男声，不要女声，不要童声，音调不要高。',(85,210),'h')]),
 'clerigo':dict(titulo='THE CLERIC',es='El clérigo: pone los precios y sabe cómo se sale',dice="Everybody wants to leave. There is only one way out... and it has wings. Twelve eyes. One suit of armor. One million diamonds. I also take potatoes.",ops=[
  ('A','Anciano misterioso','七十岁的神秘老人，男声，声音沙哑低沉，说话很慢、很轻，像在说一个秘密，最后一句突然很滑稽。',(65,160),'h'),
  ('B','Teatrero',          '五十五岁的男性，男低音，声音浑厚、洪亮、浮夸，像舞台剧里的大法师，拖腔拿调，自以为是，滑稽。低沉的成熟男声，音调不要高。',(75,190),'h'),
  ('C','Vieja con retranca','七十岁的老太太，女声，成熟女性的中音，声音干涩沙哑，精明的生意人，冷幽默，一点也不着急。不要尖细，不要像小孩，不要男声。',(140,270),'m'),
  ('D','Vendedor sibilino', '四十岁的男性推销员，声音丝滑、低沉、圆滑，笑里藏刀，慢条斯理，很会做生意。',(75,170),'h')]),
 'mama':dict(titulo='MOM',es='Mamá: sale al principio y al final',dice="Honey, have you seen my pen? ...It's late. Go to sleep. ...Wait. This is empty. What did you do with it?",ops=[
  ('A','Dulce y tranquila', '四十岁的妈妈，女声，声音温暖、柔和、有耐心，充满爱意，很自然的日常说话。成熟女声。',(150,260),'m'),
  ('B','Cansada y graciosa','四十五岁的妈妈，女声，声音略带沙哑，忙了一天很累，爱开玩笑，拿孩子没办法。成熟女声，中低音。',(135,240),'m'),
  ('C','Alegre',            '四十八岁的中年妈妈，女低音，声音厚实、温暖、爽快，像在厨房里跟孩子开玩笑，干脆利落，幽默。低沉的成熟女声，音调偏低，不要尖细，不要少女声，不要童声。',(150,275),'m')]),
 'aldeanos':dict(titulo='THE VILLAGERS',es='Los aldeanos: clientes y vecinos. Puedes quedarte con varias',dice="One diamond for twenty-six potatoes? That's robbery! ...Give me fifty-two. And don't tell my wife.",ops=[
  ('A','El carnicero',      '五十岁的屠夫，男声，嗓门很大，声音粗犷沙哑，脾气急，说话像吵架，最后小声说秘密，滑稽。',(85,230),'h'),
  ('B','La cotilla',        '五十五岁的村妇，女声，爱八卦，声音偏高但成熟，语速快，大惊小怪，最后神神秘秘地小声说。不要像小孩。',(170,330),'m'),
  ('C','El granjero viejo', '七十五岁的老农民，男声，声音干瘪、颤抖、略带鼻音，慢吞吞，又抠门又可爱。',(90,240),'h')]),
}
CASTING['aldeanos']['otras']={'B':"One diamond for twenty-six potatoes? That's robbery! ...Give me fifty-two. And don't tell my husband."}
# La toma (semilla) de cada opcion que se le mando al canal el 28 de diciembre de 2026. Las muestras estan en voces/.
SEMILLA={'narrador_A': 3, 'narrador_B': 1, 'narrador_C': 1, 'narrador_D': 1, 'narrador_E': 1, 'chico_A': 2, 'chico_B': 1, 'chico_C': 4, 'chico_D': 6, 'norm_A': 5, 'norm_B': 4, 'norm_C': 5, 'norm_D': 5, 'clerigo_A': 3, 'clerigo_B': 4, 'clerigo_C': 2, 'clerigo_D': 2, 'mama_A': 1, 'mama_B': 2, 'mama_C': 7, 'aldeanos_A': 3, 'aldeanos_B': 2, 'aldeanos_C': 2}
# Elegidas por el canal el 28 de diciembre de 2026. Al narrador lo pidio con menos pausas, mucho mas energico y pronunciando mejor las expresiones: su muestra es la misma garganta leyendo con ganas (lee_guion.py anima)
CON_GANAS={'narrador':["No way! You just found a diamond! A real one! And you jump, and you scream, and you run all the way home!","Run! Run, run, run! They're right behind you, and you're not even wearing shoes! This is the best day of your life!"]}
EN_USO={'narrador':('narrador_en_uso.flac',''),'chico':('chico_D.flac',CASTING['chico']['dice']),'norm':('norm_B.flac',CASTING['norm']['dice']),'clerigo':('clerigo_A.flac',CASTING['clerigo']['dice']),'mama':('mama_A.flac',CASTING['mama']['dice']),'aldeanos':('aldeanos_A.flac',CASTING['aldeanos']['dice'])}
# Tonos del narrador (pedido el 28 de diciembre de 2026: un poco mas expresivo). La misma garganta con cuatro formas de contarlo; el guion dice cual toca en cada linea. lee_guion.py estilos crea voces/narrador_<tono>.flac
TONOS={'narrador':{'misterio':('语气神秘、紧张，压低声音，几乎耳语，慢慢制造悬念，最后一个词突然加重。',"Shh. Don't move. Something is standing right behind you... and it's been there the whole time."),
 'guasa':('语气讽刺、搞笑，一本正经地说反话，懒洋洋地拖长重点词，好像忍着不笑。',"Oh, great. Wonderful. A house with no door! What could possibly go wrong?"),
 'ternura':('语气温柔、感动，声音柔软，带着微笑，像讲故事最暖心的那一段，语调起伏明显。',"And he doesn't even know you. But he opens the door anyway, and he smiles, and he gives you everything he has."),
 'ganas2':('语气极其兴奋、夸张，像小孩子看到奇迹，音调大起大落，每个感叹句都充满惊喜，重点词用力喊出来。',"Whoa! Look at that! A castle! A real castle, made of gold! And guess what? It's yours!")}}
