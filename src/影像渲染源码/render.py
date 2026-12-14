import numpy as np
import cv2 as cv
import os,sys,subprocess,json
from pathlib import Path
import field,celestial
out=field.out
def raw_frames(n):
    f=field.scene(n)
    return np.array([f(i*np.pi/24) for i in range(48)])
def compress(n,sky,water,colors=230,dith=4):
    stem=field.cases[n]
    raw=raw_frames(n)
    prev=raw[0].copy()
    k=np.full((300,720),sky,np.uint8)
    k[round([328,346,322,257,358,330][n]*2/3):,:]=water
    def stable(img):
        threshold=cv.absdiff(prev,img).max(axis=2)>k
        cv.copyTo(img,np.uint8(threshold),prev)
        return prev
    for frame in raw:stable(frame)
    dest=out/(stem+'.gif')
    cmd=['ffmpeg','-nostdin','-v','error','-y','-f','rawvideo','-framerate','10','-s','720x300','-pixel_format','rgb24','-i','-','-filter_complex_threads','2','-filter_complex',f'[0:v]split[p][v];[p]palettegen=stats_mode=full:max_colors={colors}[pal];[v][pal]paletteuse=dither=bayer:bayer_scale={dith}:diff_mode=rectangle','-loop','0',str(dest)]
    p=subprocess.Popen(cmd,cwd=out,stdin=subprocess.PIPE)
    for f in raw:p.stdin.write(stable(f).tobytes())
    p.stdin.close()
    if p.wait():raise RuntimeError('failed '+stem)

    (out/(stem+'.jpg')).write_bytes(cv.imencode('.jpg',raw[0][:,:,::-1],[cv.IMWRITE_JPEG_QUALITY,96])[1].tobytes())
    print(stem,dest.stat().st_size,flush=True)

if __name__=='__main__':
    import argparse
    choices=field.cases+['saturn','nebulae','moonrise','eventide']
    p=argparse.ArgumentParser(description='生成 720 × 300 单幅原创动画。结果写入当前程序旁边的 rendered。')
    p.add_argument('key',choices=choices+['all'])
    key=p.parse_args().key
    for name in choices if key=='all' else [key]:
        if name in field.cases:
            i=field.cases.index(name)
            compress(i,*[(11,15,128,5),(4,5),(4,5),(7,11,185,5),(4,5),(4,5)][i])
        else:celestial.export(name,True)
