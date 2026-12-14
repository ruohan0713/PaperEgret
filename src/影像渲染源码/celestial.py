"""Offline procedural loops. Pixel coordinates are rays, not precomposed stills."""
import cv2 as cv
import numpy as np
import math, sys, subprocess
from pathlib import Path
cv.setNumThreads(2)
W,H=720,300
N=48
ROOT=Path(__file__).resolve().parent
SAVE=ROOT/'rendered'
SAVE.mkdir(exist_ok=True)
ROOT=SAVE
Y,X=np.mgrid[:H,:W].astype('float32')
x=X-360;y=Y-150
tau=2*math.pi
def clamp(a):
    return np.clip(a,0.,1.)
def rgb(a,color):
    return a[:,:,None]*np.asarray(color,np.float32)
def fbm(seed,w=W,h=H,spacing=90,pr=.62,layers=7):
    rng=np.random.default_rng(seed)
    a=np.zeros((h,w),np.float32)
    for i in range(layers):
        ww=max(2,int(w/spacing));hh=max(2,int(h/spacing))
        a+=cv.resize(rng.standard_normal((hh,ww),dtype=np.float32),(w,h),interpolation=cv.INTER_CUBIC)*pr**i
        spacing/=2
    return (a-a.mean())/a.std()
def get(t,u,v):
    return cv.remap(t,np.asarray(u,np.float32),np.asarray(v,np.float32),cv.INTER_LINEAR,borderMode=cv.BORDER_WRAP)
def point(u,v,r):
    return np.exp(-(u*u+v*v)/(r*r))
def bloom(col,s=.44):
    hot=np.maximum(col-165,0.)
    a=cv.GaussianBlur(hot,(0,0),2)
    b=cv.GaussianBlur(cv.resize(hot,(180,75),interpolation=cv.INTER_AREA),(0,0),4)
    return col+s*(a+cv.resize(b,(W,H)))
def stars(seed,base,neb,curve):
    rng=np.random.default_rng(seed)
    field=np.exp(-(curve/75)**2)
    fog=clamp(.45+.19*fbm(seed)+.09*fbm(seed+1,spacing=35))*field
    sky=rgb((1-.48*(x/420)**2-.22*(y/180)**2),base)+rgb(fog**1.7,neb)
    dots=np.zeros_like(sky)
    n=3300
    ys=rng.integers(0,H,n);xs=rng.integers(0,W,n)
    temp=rng.random((n,1))
    dots[ys,xs]=(rng.random((n,1))**11*168+12)*(temp*[.52,.7,1]+(1-temp)*[1,.85,.72])
    return sky+dots*.62+cv.GaussianBlur(dots,(0,0),.8)*.9
def flare(u,v,rad,hue):
    q=(u*u+v*v)**.5/rad
    return rgb(240*np.exp(-q/2)+260*clamp(1.1-q)+95*np.exp(-np.abs(v)/(.1*rad)-np.abs(u)/(8*rad)),hue)
def sphere(u,v,r):
    rad=np.sqrt(u*u+v*v)
    return np.sqrt(np.maximum(0,1-(rad/r)**2)),clamp(r+.5-rad)
def over(back,front,mask):
    return back+(front-back)*mask[:,:,None]
def lunar_ball(frame,cx,cy,r,albedo,angle):
    z,mask=sphere(X-cx,Y-cy,r)
    u=(X-cx)/r;v=(Y-cy)/r
    tex=get(albedo,70+u*52+angle,60+v*52)
    lit=clamp(u*.88-v*.44+z*.19)
    return over(frame,rgb((.052+lit**.7)*(.8+.16*tex),(245,220,194)),mask)
def saturn():
    backdrop=stars(142,[10,18,32],[38,95,114],y+.49*x+52)
    backdrop+=rgb(point(x-145,y+45,200),(42,26,9))
    ang=-.257
    a=(x-15)*np.cos(ang)+y*np.sin(ang)
    b=-(x-15)*np.sin(ang)+y*np.cos(ang)
    a=a.astype('float32');b=b.astype('float32')
    r=99
    z,mask=sphere(a,b,r)
    u=a/r;v=b/r
    longitude=np.arctan2(u,z)*200
    lat=np.arcsin(clamp((v+1)/2)*2-1)
    tex=fbm(45,1280,360,56,.63)
    fine=fbm(72,1280,360,15,.64)
    grain=fbm(72,256,160)
    # Dense dust lanes separated by the Cassini and Encke gaps.
    def band(q,start,stop):
        return clamp((q-start)*1.1)*clamp((stop-q)*1.1)
    def density(q):
        arcs=.72+.09*np.cos(q*1.4)+.05*np.sin(2.1*q+np.sin(q*.91))+.09*np.sin(q*.7)
        return arcs*(.34*band(q,118,145)+1.1*band(q,147,202)+.88*band(q,210,232)+.71*band(q,234,249)+.14*band(q,262,268))
    def make(p):
        t=.264+.011*np.sin(p)
        h=np.sqrt(1-t*t)
        latitude=np.arcsin(np.clip(v*h-z*t,-1,1))
        lon=np.arctan2(u,z*h+v*t)*200
        cloud=get(tex,lon+79*np.sin(p),latitude*250+168)
        dust=get(fine,lon+47*np.sin(p),latitude*205+168)
        l=latitude+.011*cloud
        vol=.88+.052*np.sin(l*97)+.034*np.sin(l*172)+.034*np.sin(l*614)+.05*cloud+.034*dust
        pale=clamp(.36+.43*np.sin(l*15)+.23*np.sin(l*28)+.15*dust)
        surface=rgb(vol,[220,155,92])+rgb(pale,[49,76,91])
        # Lamp direction in ring coordinates, with projected shadow on the gas giant.
        light=clamp(.89*u-.42*v+.192*z)
        dist=-(b*h-z*r*t)/(-.42*h-.192*t)
        radius=np.sqrt((a+dist*.89)**2+((b-dist*.42)*t+(z*r+dist*.192)*h)**2)
        shade=1-.68*density(radius)*(dist>0)
        rim=(1-z)**4
        globe=surface*((light**.67*shade+.046)[:,:,None])+rgb(rim*(.18+.8*light),[240,212,173])+rgb(rim*(1-light),[18,61,89])
        pic=over(backdrop,globe,mask)
        # Plane ray intersection and front/back visibility against the globe.
        q=np.sqrt(a*a+(b/t)**2)
        depth=b*h/t
        phase=np.arctan2(b/t,a)
        tangent=np.maximum(0,-(.89*a-.42*b+.192*depth))
        d=np.sqrt(np.maximum(0,q*q-tangent*tangent))
        glow=clamp((d-r+8)/16)
        tau1=cv.GaussianBlur(density(q),(0,0),.49)
        broad=clamp(.65+.19*np.cos(q*.17)+.04*np.cos(q*.79)+.08*np.sin(phase*5+p))
        lit=glow*broad+.072
        rings=rgb(lit,[255,210,149])+rgb(lit*np.sin(q*.31),[12,23,32])+rgb(clamp((q-198)/22)*glow,[5,19,32])
        opacity=clamp(tau1*1.13)*np.where(depth>z*r,1,1-mask)
        pic=over(pic,rings,opacity)
        pic=lunar_ball(pic,110+10*np.cos(p),91+5*np.sin(p),16,grain,8*np.sin(p))
        pic=lunar_ball(pic,618+6*np.cos(p),202+6*np.sin(p),7,grain,10*np.sin(p))
        return bloom(pic+flare(x-232,y+105,2.8,[1,.89,.67]),.21)
    return make

def nebulae():
    bg=stars(568,[8,9,30],[50,22,83],.63*x+y-10)
    xx=.956*x-.292*y
    yy=.292*x+.956*y
    yy/= .46
    radius=np.sqrt(xx**2+yy**2)
    phase=np.arctan2(yy,xx)
    coarse=fbm(519,spacing=43,pr=.74)
    gas=fbm(104,1450,460,91,.66)
    detail=fbm(219,1450,460,36,.72)
    theta=phase-2.97*np.log1p(radius/44)
    A=radius*np.cos(theta)*1.61+725
    B=radius*np.sin(theta)*1.13+230
    g=get(gas,A,B)
    h=get(detail,A,B)
    wind=2*theta+.36*g+.12*h
    arms=clamp(.53+.43*np.cos(wind)+.24*np.sin(wind*2)+.13*coarse)
    envelop=np.exp(-(radius/242)**2)
    clumps=clamp(.52+.15*g+.20*h+.083*coarse)
    haze=envelop*(.19+clumps**1.5*1.34)*(.22+arms)
    color=rgb(haze,[64,128,212])+rgb(haze*clamp(g*.8+.56),[102,6,35])
    region=clamp(.36+.14*coarse+.27*h+.28*g)
    core=rgb(np.exp(-(np.sqrt(xx*xx+.51*yy*yy)/78)**1.38),[229,137,68])
    lanes=clamp(.72+.33*g+.35*h)
    disk=(color+core)*(1-.86*clamp(.88-lanes)[:,:,None])
    base=bg+disk+rgb(envelop*arms*region**5,[108,81,48])
    rng=np.random.default_rng(432)
    def cluster(n):
        r=315*rng.random(n)**.67
        a=2.97*np.log1p(r/44)+rng.normal(0,.35,n)+rng.integers(0,2,n)*math.pi
        z=rng.normal(0,9,n)
        color=rng.random((n,1))*[.44,.34,.16]+[.52,.62,.95]
        return r,a,z,color
    r,a,z,col=cluster(12600)
    def make(p):
        # Inclined volume with differential motion of the two spiral arms.
        orbit=a+.026*np.sin(p-2*r/260)*(.4+210/(r+44))
        U=r*np.cos(orbit);V=r*np.sin(orbit)*.46-z*.888
        sx=360+.956*U+.292*V;sy=150-.292*U+.956*V
        dx=sx-np.floor(sx);dy=sy-np.floor(sy)
        amp=clamp(1-r/315)**.8*(.7+.3*np.cos(p+a*20+r*15))
        dots=np.zeros_like(bg)
        for k,wx in enumerate([1-dx,dx]):
            for j,wy in enumerate([1-dy,dy]):
                iy=sy.astype(int)+j;ix=sx.astype(int)+k
                ok=(iy>=0)&(iy<H)&(ix>=0)&(ix<W)
                np.add.at(dots,(iy[ok],ix[ok]),(col*(wx*wy*amp*87)[:,None])[ok])
        stream=rgb(haze*np.sin(p+wind*2+radius*.04),[3,5,6])
        lit=base+stream+dots+cv.GaussianBlur(dots,(0,0),1.4)
        lit=lit*.82+rgb(point(x,y,25),[130,88,41])
        return bloom(lit+flare(x,y,7,[1,.76,.56])+flare(x+203,y+64,2.4,[1,.88,.52])+flare(x-210,y-70,1.8,[.55,.86,1]),.32)
    return make


def eventide():
    # Apparent direct and bent paths from the accretion disk, plus a photon rim.
    u=.9888*x-.149*y
    v=.149*x+.9888*y
    q=np.sqrt(u*u+v*v)+1e-3
    th=np.arctan2(v,u)
    crit=73.
    sky=stars(224,[9,8,19],[44,24,41],y-.34*x)
    sky+=rgb(np.exp(-q/190),[27,15,5])
    vu=q-crit**2/q
    backdrop=get(sky,360+vu*np.cos(th),150+vu*np.sin(th))
    grain=fbm(952,1200,660,91,.68)
    tiny=fbm(535,950,420,18,.71)
    def plasma(rad,phi,brightness):
        r=rad/crit
        sweep=np.maximum(.02,r-1)
        tint=clamp((r-1.09)*.7)
        noise1=get(grain,phi*157+sweep*98,r*145)
        noise2=get(tiny,phi*115+sweep*211,r*160)
        hot=clamp(.5+.18*noise1+.26*np.sin(r*23+.88*noise1)+.15*noise2)
        gas=(.28+hot)*np.exp(-.65*np.maximum(0,r-1.3))
        glow=clamp((r-1.09)*14)*(1-.87*clamp((r-4.3)/2))
        mass=gas*glow*brightness*(.98-.4*np.cos(phi))
        warm=rgb(mass,[330,125,41])+rgb(mass*clamp((2-r)*1.1),[77,104,84])
        return warm,phi*4.0+r*13.6+noise1,phi*13-r*15+noise2
    # Perspective disk intersects the photon shadow at the near rim.
    d=v/.164
    radial=np.sqrt(u*u+d*d)
    phi=np.arctan2(d,u)
    front=clamp(v/3+.5)
    impact=clamp((np.abs(u)-crit*.99)/16)
    direct=plasma(radial,phi,.85*(impact+front*(1-impact)))
    t0=crit*(1.02+.31*np.abs(np.sin(th)))
    lensed=plasma(crit*1.08+np.maximum(0,q-t0)*4.4,th,clamp((q-t0)/5)*.94)
    photon=point(q-crit,0,1.13)
    white=rgb(photon,[227,187,139])
    ember=rgb(np.exp(-np.abs(q-crit)/4.3),[138,63,27])
    aura=rgb(clamp(v/13)*np.exp(-np.abs(q-crit)*.072),[48,13,6])
    beam=rgb(np.exp(-np.abs(v)/2-np.abs(u)/275)*clamp((q-crit)/20),[117,56,23])
    hole=clamp((q-crit)*.56)
    backdrop=backdrop*hole[:,:,None]+ember+aura+beam+white
    halo=rgb(clamp((-u+110)/190)*np.exp(-np.abs(v)/12-np.abs(u)/230),[60,31,18])
    def layer(data,p):
        col,alpha,beta=data
        return col*(.91+.19*np.sin(alpha-p)+.11*np.cos(beta-2*p))[:,:,None]
    def make(p):
        light=cv.GaussianBlur(layer(direct,p)+layer(lensed,p+.61),(0,0),.56)
        appear=backdrop+light+halo
        appear+=rgb(point(u+76,v-9,24),[100,44,4])
        return bloom(appear,.53)
    return make

def moonrise():
    # Intersect a spherical moon with parallel camera rays. Crater profiles
    # perturb the lunar surface normals. A second sphere carries rotating seas.
    back=stars(712,[3,8,23],[19,43,70],y-.28*x+92)
    px=X-174;py=Y-83
    z,planet=sphere(px,py,42)
    lon=np.arctan2(px/42,z);lat=np.arcsin(clamp(py/84+.5)*2-1)
    water=fbm(99,516,256,41,.56)
    cirrus=fbm(102,516,256,28,.71)
    cx=x-51
    R=967.
    cy=Y-R-149
    depth,mask=sphere(cx,cy,R)
    h=cy+np.sqrt(R*R-cx*cx)
    floor=fbm(734,1450,885,54,.75)
    regolith=fbm(57,1450,885,19,.7)
    craters=np.zeros_like(floor)
    rng=np.random.default_rng(48)
    for scale,n in [(84,9),(37,45),(18,240),(8,920),(4,1600)]:
        for i in range(n):
            r=int(rng.uniform(.55,1.34)*scale)+1
            ix,iy=rng.integers(0,1450),rng.integers(0,885)
            l,rh=max(ix-r,0),min(ix+r+1,1450)
            u,b=max(iy-r,0),min(iy+r+1,885)
            gy,gx=np.mgrid[u:b,l:rh]
            dist=np.sqrt((gy-iy)**2+(gx-ix)**2)/r
            craters[u:b,l:rh]+=r*(.16*np.exp(-((dist-.71)/.099)**2)-.27*clamp(1.1-2.2*dist**2))
    surface=floor*1.16+regolith*.75+craters
    slope_y,slope_x=np.gradient(surface)
    # The apparent horizon is broken by ridges along the limb.
    elev=get(floor,X*1.7+180,np.ones_like(X)*20)*1.44
    mask=clamp(h+elev+.3)
    du=cx*1.56+720
    dv=80+depth*1240
    normal_x=get(slope_x,du,dv)
    normal_y=get(slope_y,du,dv)
    stone=get(floor,du,dv)
    grit=get(regolith,du,dv)
    incidence=np.clip(.45*depth-.14-1.12*normal_y+.19*normal_x,-1,1)
    dust=clamp(.78+.12*stone+.1*grit)
    field=clamp(.32+.69*incidence)
    plain=rgb(dust*(.08+.76*field),[116,134,159])
    warmth=rgb(dust*(.14+1.4*field)*clamp(1.5-h/160)*np.exp(-np.abs(X-474)/125),[164,89,29])
    distant=np.exp(-np.maximum(h,0)/23)
    horizon=rgb(distant,[34,32,26])
    sunX=X-471.
    def make(p):
        offset=16*math.sin(p)
        land=get(water,255+lon*83+offset,127+lat*80)
        bands=get(cirrus,256+lon*83+offset+4*math.cos(p),122+lat*80+7*land)
        earth=rgb(clamp(.8-.17*bands),[23,84,164])+rgb(clamp(land*3),[58,46,-40])+rgb(clamp(bands-.08),[131,153,211])
        earth=earth*clamp(px/42*.85+py/42*.42+.21*z)[:,:,None]+rgb((1-z)**3,[29,112,177])
        sky=over(back,earth,planet)
        rise=.5-.5*math.cos(p)
        eu=sunX+7*math.sin(p)
        ev=Y-154+21*rise
        hot=point(eu,ev,13)
        sky+=rgb(hot,[850,615,499])+rgb(np.exp(-np.sqrt(eu*eu+ev*ev)/35),[367,147,53])+rgb(point(eu,ev,122),[59,33,14])
        sky+=rgb(np.exp(-np.abs(h)/3.1)*clamp(1-np.abs(eu)/420),[246,113,58])
        lit=plain+warmth*(.52+.62*rise)+horizon
        picture=over(sky,lit,mask)
        optics=flare(eu,ev,8,[1,.91,.63])+rgb(np.exp(-np.abs(ev)/1.61-np.abs(eu)/150),[139,84,32])
        picture+=optics*(.14+.74*rise)
        return bloom(picture,.37)
    return make

def export(name,full=False):
    scene=globals()[name]()
    directory=ROOT/name
    directory.mkdir(exist_ok=True)
    for i in range(N if full else 1):
        frame=np.uint8(np.clip(scene(tau*i/N),0,255))[:,:,::-1]
        if i==0:
            (SAVE/(name+'.jpg')).write_bytes(cv.imencode('.jpg',frame,[cv.IMWRITE_JPEG_QUALITY,96])[1].tobytes())
        (directory/f'{i:03d}.png').write_bytes(cv.imencode('.png',frame,[cv.IMWRITE_PNG_COMPRESSION,2])[1].tobytes())
    if full:
        encode(name)
def encode(stem):
    k={'saturn':7, 'nebulae':6, 'moonrise':5, 'eventide':4}[stem]
    here=ROOT
    d=here/stem
    raw=[cv.imdecode(np.frombuffer((d/f'{i:03d}.png').read_bytes(),np.uint8),1) for i in range(48)]
    prev=raw[0].copy()
    def stable(img):
        mask=cv.absdiff(prev,img).max(axis=2)
        cv.copyTo(img,np.uint8(mask>k),prev)
        return prev
    for q in raw[-10:]:stable(q)
    cmd=['ffmpeg','-nostdin','-v','error','-y','-f','rawvideo','-framerate','12','-s','720x300','-pixel_format','bgr24','-i','-','-filter_complex_threads','2','-filter_complex','[0:v]split[p][v];[p]palettegen=stats_mode=full:max_colors=230[pal];[v][pal]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle','-loop','0','smaller.gif']
    p=subprocess.Popen(cmd,cwd=d,stdin=subprocess.PIPE)
    for frame in raw:p.stdin.write(stable(frame).tobytes())
    p.stdin.close()
    if p.wait():raise RuntimeError('GIF encoding failed')
    gif=d/'smaller.gif'
    (SAVE/(stem+'.gif')).write_bytes(gif.read_bytes())
    print(stem,gif.stat().st_size,flush=True)
