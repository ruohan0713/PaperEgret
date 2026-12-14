"""原创风光循环。用高度场构造实景感山体和森林，以波面法线折射远景。无输入图片。"""
from pathlib import Path
import sys, subprocess
import numpy as np
import cv2
from numba import njit
from numpy import sin,cos,exp,sqrt,pi
cv2.setNumThreads(2)
out=Path(__file__).resolve().parent/'rendered'
out.mkdir(exist_ok=True)
W,H=1080,450
Y,X=np.mgrid[0:H,0:W].astype('f')
x=X/W;y=Y/H
def v(q):return np.array(q,dtype='f')
def rgb(m):return m[...,None]
def sat(q):return np.clip(q,0,1)
def lerp(a,b,f):return a+(b-a)*rgb(f)
def noise(seed,ww,hh,sh=(H,W)):
    a=np.random.default_rng(seed).standard_normal((max(1,int(hh)),int(ww)),dtype='f')
    return cv2.resize(a,(sh[1],sh[0]),interpolation=cv2.INTER_CUBIC)
def fb(seed,ww,hh,n=6,dec=.53,sh=(H,W)):
    return sum(noise(seed+i*61,ww*2**i,hh*2**i,sh)*dec**i for i in range(n))
def sample(im,u,w):return cv2.remap(im,u.astype('f'),w.astype('f'),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
def glow(u,vv,l):return exp(-sqrt((x-u)**2+((y-vv)/2.4)**2)/l)
def blur(q,d):return cv2.GaussianBlur(q,(0,0),d)
@njit(cache=True)
def mountains(field,level,bases,snow,light,dark,warm,cols):
    h,w=field.shape
    res=np.zeros((H,W,4),np.float32)
    for i in range(1,w-1):
        bottom=level
        for j in range(h-2,0,-1):
            top=int(level-field[j,i]+.5)
            if top>=bottom:continue
            dx=(field[j,i+1]-field[j,i-1])*.5
            dz=(field[j+1,i]-field[j-1,i])*.5
            ct=1/np.sqrt(1+dx*dx+dz*dz)
            lit=max(0,min(1,(dx*.92-dz*.12+.38)*ct))
            shadow=field[j,i]<bases[j,i]-2
            if shadow:lit*=.12
            amount=min(1,max(0,(field[j,i]-snow+33*(ct-.38)+cols[j,i]*6)*.55))
            for k in range(3):
                rock=dark[k]*(.47+.52*ct)+lit*(light[k]*.41)
                ice=dark[k]*1.47+light[k]*(.065+.13*ct)+warm[k]*lit*.82
                a=(rock+(ice-rock)*amount)*(1+.065*cols[j,i])
                for t in range(max(0,top),min(H,bottom)):
                    res[t,i-1,k]=a
                    res[t,i-1,3]=1
            bottom=top
    return res
def alpine(seed,level,relief,offset,span,light,dark,warm,snow=64):
    sh=(384,W+2)
    zz,xx=np.mgrid[:sh[0],:sh[1]].astype('f')
    a=fb(seed,10,5,7,.53,sh)
    b=fb(seed+29,14,6,7,.53,sh)
    spine=1-np.minimum(1,abs((zz-175)/185))**1.32
    p=spine*(.24+.76*exp(-((xx-offset)/span)**2)+.17*sin(xx/89+seed))
    t=p*relief+spine*(a*14-abs(b)*21+5)+spine*fb(seed+33,47,18,5,.55,sh)*4
    t=t-8
    s=np.maximum.accumulate(t+.32*xx,axis=1)-.32*xx
    return mountains(t,level,s,snow,v(light),v(dark),v(warm),fb(seed+57,160,109,3,.45,sh))
def trees(seed,level,u,dense):
    rng=np.random.default_rng(seed)
    mask=np.zeros((H,W),np.float32)
    b=(level-u).astype('i')
    mask[Y>=b]=1
    for i in rng.integers(0,W,int(1300/dense)):
        n=max(4,int(rng.lognormal(2,.38)*dense))
        w=int(n*.095)
        yy=b[i]-n
        cv2.line(mask,(i,yy),(i,b[i]+2),1,max(1,n//48))
        for m in np.arange(3,n,max(1,n//25)):
            for j in [-1,1]:
                dx=int(rng.uniform(.5,1.6)*m*w/n*(1 if (m*8/n)%1>.28 else .51))
                cv2.line(mask,(i,int(yy+m)),(i+j*dx,int(yy+m+dx*.8)),1,max(1,int(n/32)))
    return blur(mask,.57)
def stars(seed,number):
    rng=np.random.default_rng(seed)
    a=np.zeros((H,W,3),'f')
    for n in range(number):
        q=rng.power(.45)
        yy,xx=rng.integers(0,H),rng.integers(0,W)
        a[yy,xx]=v([1,.91,.74] if n%5==0 else [.76,.9,1])*q*rng.uniform(40,210)
        if n%113==0:a[yy,xx]*=5.4
    return blur(a,.58)+blur(a,1.5)*.66+blur(a,3.6)*1.34
def aurora(q,base):
    # 多层极光帘，沿弯曲场线积分。平滑回环并让褶皱各自运动。
    top=base.copy()
    u=x-.044*sin(q+3*x)+.057*y*(2*x-1)+.009*sin(q*2-x*8+y*4)
    for i in range(3):
        arg=q+i*3.86
        f=u*8+i*4
        sw=.045*sin(f*1.68+sin(arg)*.87)+.082*sin(f*.8+.48*cos(arg))+.008*sin(f*4-.75*sin(q))
        band=.43+sw-i*.145+.098*sin(f*.5+i*3+cos(arg)*.58)
        h=band-y
        fine=.83+.08*sin(u*314+arg)+.065*cos(u*607-arg)+.055*sin(u*1418+arg)+.09*cos(u*129-arg)+.09*sin(u*961+f*3.4)
        strength=(.53+.34*sin(u*19+arg)+.073*sin(50*u+arg)+.1*sin(f*7-q*2))*(1-.15*i)
        mask=exp(-np.maximum(h,0)*8.9+np.minimum(h,0)*63)*strength*fine
        top+=rgb(mask)*v([48,188,116])+rgb(strength*exp(-((h-.155)/.109)**2))*v([48,4,75])
        top+=rgb(exp(-abs(h)*11)*strength)*v([4,28,21])
    return top
cases=['boreal','summit','silkway','afterglow','mistwood','bluehour']
def scene(n):
    seed=372+n*92
    level=[328,346,322,257,358,330][n]
    day=n in [1,3,4,5]
    deep=[[2,7,26],[25,67,119],[3,5,21],[38,52,91],[74,120,133],[32,47,89]][n]
    pale=[[63,117,142],[255,209,157],[124,99,138],[255,139,70],[254,225,178],[254,172,152]][n]
    base=lerp(v(deep),v(pale),sat(Y/level)**1.48)
    cloud=fb(seed,7,13,7,.54)
    low=fb(seed+233,6,24,6,.48)
    cirrus=fb(seed+112,4,43,6,.54)
    forest=[]
    star=stars(seed,4100 if n==0 else 9200) if not day else None
    if n==2:
        a=fb(seed+192,8,3,8,.66)
        b=fb(seed+841,14,7,7,.65)
        band=x+.27*y-.65+.017*a
        dust=exp(-(band/.136)**2)
        center=exp(-(band/.054)**2)
        field=stars(3993,131000)
        base+=rgb(dust*(.45+.115*a))*v([72,91,129])+rgb(center*sat(.75-.32*b+.17*a))*v([109,69,50])
        base+=rgb(dust*1.7+center*1.5)*field
    if day:
        u=[0,.27,0,.665,.68,.27][n]
        r=[0,.405,0,.51,.335,.23][n]
        d=sqrt((X-u*W)**2+(Y-r*H)**2)
        base+=rgb(glow(u,r,.165))*v([96,60,24])
        if n==5:base+=rgb(sat(10.7-d))*v([213,208,179])+rgb(exp(-d/26))*v([54,34,23])
    ridges=[]
    if n in (0,1,2,5):
        lut={0:([47,113,146],[9,25,47],[59,95,118]),1:([218,182,159],[33,54,82],[255,158,88]),2:([71,89,122],[13,18,41],[95,85,112]),5:([132,137,190],[44,53,89],[230,138,129])}
        for i in range(2):
            if i==0:r1=alpine(seed+391,level,117 if n==1 else 96,370,1150,*lut[n],33)
            else:r1=alpine(seed,level,[139,209,143,0,0,144][n],[85,713,927,0,0,895][n],272,*lut[n],61)
            ridges.append(r1)
    for i in range(6 if n==4 else 3):
        k=i+1
        a=fb(seed+k*61,4,1,7,.46,(2,W))[0]
        if n==4:
            z=147-21*i+a*13+sin(x[0]*5+i*4)*37
            tint=lerp(v([12,45,49]),v([161,177,159]),np.array([1-i*.187]))[0]
        elif n==3:
            z=36-i*12+a*6-sin(x[0]*4-.95)*18-x[0]*28
            tint=v([54,44,55])+v([33,19,10])*(2-i)
        else:
            z=28-11*i+((x[0]-.48)*2)**2*53+sin(x[0]*6+i*3)*12+a*6
            tint=([v([4,12,23]),v([14,34,45]),v([5,9,17]),0,0,v([13,21,43])][n])+(2-i)*(13 if day else 4)
        z=np.maximum(-18,z)
        mask=trees(seed+i,level,z,(.32+.26*i) if n!=3 else .19)
        if n==4:mask=blur(mask,1 if i<2 else .59)
        mask[Y>=level]=0
        forest.append((mask,tint,z))
    sea=sat((Y[level:]-level)/(H-level))
    U=X[level:];V=Y[level:]
    # 近处的短波法线撕开反光，远处反光变得密集。
    water=[fb(seed+i,36,118,4,.53,sea.shape) for i in [129,529,31,125]]
    def loop(q):
        picture=base.copy()
        if n==0:picture=aurora(q,picture)
        if day:
            lum=glow(u,r,.14)
            cc=sample(cloud,X+17*sin(q),Y+2*cos(q))*.54+cirrus*.32
            picture=lerp(picture,lerp(v([136,123,142]),v([255,202,137]),sat(.27+lum*1.6+cc*.1)),sat(cc*.91-.13+cos(q)*.05)*(.65 if n!=4 else .2))
            if n in (1,3,4):
                picture+=rgb(exp(-d/48))*v([161,114,54])+rgb(exp(-d/12))*v([149,120,64])+rgb(sat((16 if n==3 else 9)-d))*v([190,206,274])
            if n==3:
                haze=sample(low,X+16*sin(q),Y+cos(q))
                picture=lerp(picture,v([255,158,94]),sat(haze-.28)*.42*exp(-((y-.5)/.13)**2))
        else:
            picture+=star*rgb(.88+.34*sin(17*X+Y+q*2))
            if n==2:
                for k in range(3):
                    f=(q/(pi*2)+k*.32)%1
                    if f<.24:
                        a=f/.24;xp=887-k*239-184*a;yp=22+k*17+89*a
                        tail=(X-xp)
                        value=exp(-abs(Y-yp+tail*.48)*1.8-np.maximum(0,tail)*.029)*sat(tail+1)*sin(a*pi)
                        picture+=rgb(value)*v([215,212,211])
        thin=sample(low,X+24*sin(q),Y+3*cos(q))
        for i,m in enumerate(ridges):
            f=sat((Y-level+86)/100)
            picture=lerp(picture,lerp(m[:,:,:3],v(pale),sat(f*.39+.16*(1-i)+thin*.048)),m[:,:,3])
            if n==1:picture+=rgb(glow(u,r,.069))*v([97,49,19])
        for i,(mask,tint,z) in enumerate(forest):
            picture=lerp(picture,v(tint),mask)
            if n==4:
                mist=sample(low if i%2==1 else cloud,X+42*sin(q+i*.89)+i*172,Y+i*67+3*sin(q*2))
                center=level-108+i*20
                f=exp(-((Y-center)/36)**2)*sat(.69+mist*.24)
                picture=lerp(picture,v([241,230,204]),f*.74)
                picture+=rgb(glow(u,r,.128))*v([27,17,6])
            elif i!=len(forest)-1:
                picture=lerp(picture,v(pale),exp(-((Y-level+17-i*6)/18)**2)*(.23+thin*.07))
        ripple=water[0]*sin(q)+water[1]*cos(q)+.46*(water[2]*sin(q*2)+water[3]*cos(q*2))
        river=sample(picture,U+ripple*(.41+2.2*sea),level-3-(V-level)*(1.17 if n!=3 else .81)+ripple*(.18+sea**1.15*(26 if n==3 else 7.9)))
        if n==3:
            river=lerp(river,v([19,34,63]),sat(.36+.3*ripple+sea*.17))
            river+=rgb(sat(1.05-abs((U-u*W+ripple*12)/(35+sea*132)))*sat(-ripple+.19))*v([238,165,93])
        else:
            strength=.9-.24*sea
            river=river*rgb(strength)+rgb(1-strength)*v([12,44,52] if day else [7,18,36])
        picture[level:]=river
        return cv2.resize(np.clip(picture,0,255).astype('uint8'),(720,300),interpolation=cv2.INTER_AREA)
    return loop
