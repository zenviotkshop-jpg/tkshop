import cv2, numpy as np, sys
im=cv2.imread('assets/boca_antes.png')
h,w=im.shape[:2]
hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV).astype(np.float32)
H,S,V=hsv[...,0]*2,hsv[...,1]/255,hsv[...,2]/255
band=np.zeros((h,w),np.uint8);band[int(h*.30):int(h*.60),:]=1
teeth=((H>18)&(H<62)&(V>.42)&(S<.62)&(band>0)).astype(np.uint8)
teeth=cv2.morphologyEx(teeth,cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
# rellenar manchas oscuras dentro de los dientes
teeth=cv2.morphologyEx(teeth,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(31,31)))
n,lab,st,_=cv2.connectedComponentsWithStats(teeth)
keep=np.zeros_like(teeth)
for i in range(1,n):
    if st[i,cv2.CC_STAT_AREA]>1500: keep[lab==i]=1
near=cv2.dilate(keep,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(15,15)))
stain=((H>18)&(H<48)&(V>.22)&(V<.58)&(S>.38)&(near>0)&(band>0)).astype(np.uint8)
n2,lab2,st2,_=cv2.connectedComponentsWithStats(stain)
sm=np.zeros_like(stain)
for i in range(1,n2):
    if 8<st2[i,cv2.CC_STAT_AREA]<1800: sm[lab2==i]=1
sm=cv2.dilate(sm,np.ones((3,3),np.uint8))
kb=cv2.GaussianBlur(keep.astype(np.float32),(0,0),6)
dk=((H>4)&(H<50)&(V>.07)&(V<.50)&(S>.18)&(kb>.14)&(band>0)).astype(np.uint8)
n3,lab3,st3,_=cv2.connectedComponentsWithStats(dk)
for i in range(1,n3):
    if 4<st3[i,cv2.CC_STAT_AREA]<2500: sm[lab3==i]=1
sm=cv2.dilate(sm,np.ones((3,3),np.uint8))
im=cv2.inpaint(im,sm*255,4,cv2.INPAINT_TELEA)
keep=np.clip(keep+sm,0,1)
hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV).astype(np.float32)
mask=cv2.GaussianBlur(keep.astype(np.float32),(0,0),3)
cv2.imwrite('assets/dientes_mascara.png',(mask*255).astype(np.uint8))
L=cv2.cvtColor(im,cv2.COLOR_BGR2LAB).astype(np.float32)
Lc,a,b=L[...,0],L[...,1],L[...,2]
# manchas: zonas más oscuras que su entorno dentro del diente -> se aclaran
blurL=cv2.GaussianBlur(Lc,(0,0),9)
dark=np.clip((blurL-Lc)/25,0,1)
Lw=Lc+dark*(blurL-Lc)*1.1
Lw=np.clip(Lw*1.05+16,0,242)
aw=128+(a-128)*.35; bw=128+(b-128)*.28+1
out=np.stack([Lc*(1-mask)+Lw*mask, a*(1-mask)+aw*mask, b*(1-mask)+bw*mask],-1)
res=cv2.cvtColor(np.clip(out,0,255).astype(np.uint8),cv2.COLOR_LAB2BGR)
cv2.imwrite('assets/boca_despues.png',res)
print('dientes px:',int(keep.sum()))
