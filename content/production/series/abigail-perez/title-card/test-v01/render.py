from pathlib import Path
import subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent
W, H, FPS = 720, 1280, 24
src = Image.open(ROOT / 'reference.png').convert('RGB').resize((W,H), Image.Resampling.LANCZOS)
# Polygons follow the existing paper edges; all lettering remains original pixels.
def polygon(points):
    mask = Image.new('L',(W,H))
    ImageDraw.Draw(mask).polygon([(round(x*W/941),round(y*H/1672)) for x,y in points],fill=255)
    return mask
upper = polygon([(78,445),(818,404),(897,744),(58,842),(49,807)])
lower = polygon([(135,817),(837,739),(905,1039),(191,1112),(138,1077)])
tape = polygon([(132,1085),(844,1028),(892,1135),(91,1211)])
# Remove only the title pieces from the background for the entrance animation.
union = Image.fromarray(np.maximum.reduce([np.array(x) for x in (upper,lower,tape)]))
arr = np.array(src)
texture = np.tile(arr[160:290,160:560],(12,3,1))[:H,:W]
base = Image.composite(Image.fromarray(texture),src,union.filter(ImageFilter.GaussianBlur(2)))
layers=[]
for mask in (tape,lower,upper):
    layer=src.convert('RGBA'); layer.putalpha(mask)
    layers.append(layer)
def progress(t,start,duration):
    return max(0,min(1,(t-start)/duration))
def ease(p):
    return 1-(1-p)**3
proc=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-an','-c:v','libx264','-crf','18','-pix_fmt','yuv420p',str(ROOT/'silent.mp4')],stdin=subprocess.PIPE)
previews=[]
for n in range(60):
    t=n/FPS
    frame=base.convert('RGBA')
    # Title first, surname second, subtitle third.
    movements=[(0.55,0.35,500,0),(0.25,0.38,0,-850),(0,0.32,-900,0)]
    for layer,(start,duration,dx,dy) in zip(layers,movements):
        p=progress(t,start,duration)
        if p>0:
            f=1-ease(p)
            frame.alpha_composite(layer,(round(dx*f),round(dy*f)))
    # Restore the exact approved still after the pieces settle.
    if t>=0.92:
        frame=src.convert('RGBA')
    # Brief terminal blink in the lower-left decoration.
    if 1.70<=t<1.83:
        region=(int(120*W/941),int(1340*H/1672),int(237*W/941),int(1439*H/1672))
        patch=frame.crop(region).convert('RGB')
        a=np.array(patch); green=(a[:,:,1]>a[:,:,0]*1.2)&(a[:,:,1]>a[:,:,2]*1.2)
        a[green]=(a[green]*0.25).astype('uint8')
        frame.paste(Image.fromarray(a),region[:2])
    rgb=frame.convert('RGB')
    proc.stdin.write(rgb.tobytes())
    if n in (4,12,22,36): previews.append(rgb.resize((270,480)))
proc.stdin.close()
if proc.wait()!=0: raise RuntimeError('Video render failed')
sheet=Image.new('RGB',(1080,480))
for i,p in enumerate(previews): sheet.paste(p,(i*270,0))
sheet.save(ROOT/'contact-sheet.jpg')
subprocess.run(['ffmpeg','-y','-v','error','-i',str(ROOT/'silent.mp4'),'-i',str(ROOT/'music-source.mp3'),'-t','2.5','-map','0:v:0','-map','1:a:0','-c:v','copy','-af','afade=t=in:st=0:d=0.015,afade=t=out:st=2.20:d=0.30,loudnorm=I=-16:TP=-1.5:LRA=7','-c:a','aac','-b:a','192k','-movflags','+faststart',str(ROOT/'abigail-portadilla-v01.mp4')],check=True)
print(ROOT/'abigail-portadilla-v01.mp4')
