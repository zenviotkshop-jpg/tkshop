# recortes.py <banner.png> <salida.png>: como se ve en movil (1546x423), ordenador (2560x423) y tele
import sys
from PIL import Image
b=Image.open(sys.argv[1]).convert('RGB');o=Image.new('RGB',(1600,1330),'#181818')
o.paste(b.resize((1280,720),Image.LANCZOS),(20,10));o.paste(b.crop((0,508,2560,931)).resize((1560,258),Image.LANCZOS),(20,750));o.paste(b.crop((507,508,2053,931)).resize((1040,285),Image.LANCZOS),(20,1026));o.paste(b.crop((507,508,2053,931)).resize((390,107),Image.LANCZOS),(1100,1026));o.save(sys.argv[2])
