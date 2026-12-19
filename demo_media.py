"""Optional demo generator. Run in an empty directory to avoid replacing customized art."""
import math, subprocess
import cv2 as cv
import numpy as np

names = ['Orbit', 'Signal', 'Drift', 'Arc', 'Pulse', 'Tide']
colors = [(57,116,255),(231,186,83),(192,99,235),(70,210,181),(111,83,250),(230,160,125)]
angles = np.linspace(0, math.tau, 145)
cs, sn = np.cos(angles), np.sin(angles)

def frame(index, phase, width, height, scale=1):
    ink = np.array(colors[index])
    img = np.full((height,width,3), (12,8,7), np.uint8)
    for j in range(50):
        a = j * math.tau / 50
        tilt = phase + a * (index+1) / 2
        x = cs * (.85+.22*np.sin(3*a+phase))
        y = sn * (.20+.17*np.cos(2*a+phase))
        z = .39 * np.sin(a) + sn*.12
        depth = height*.40*scale/(1-z*.45)
        px = width/2 + (x*np.cos(tilt)-y*np.sin(tilt)+.32*np.cos(a))*depth
        py = height/2 + (x*np.sin(tilt)+y*np.cos(tilt)+.36*np.sin(a))*depth
        rgb = ink*(.45+.5*math.sin(a+phase)**2)+25
        cv.polylines(img,[np.column_stack([px,py]).astype('int32')],True,rgb.tolist(),1,cv.LINE_AA)
    return img

def video(path, index, seconds=4, width=576, height=324):
    fps = 24
    cmd = ['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{width}x{height}',
           '-r',str(fps),'-i','-','-map_metadata','-1','-an','-c:v','libx264','-threads','3',
           '-preset','veryfast','-crf','21','-pix_fmt','yuv420p','-movflags','+faststart',path]
    with subprocess.Popen(cmd,stdin=subprocess.PIPE) as enc:
        for i in range(int(seconds*fps)):
            t = i/fps
            phase = math.tau*t/4
            if index is None:
                img = frame(min(5,int(t/4.5)),phase,width,292,1+1.4*math.sin(t*.7)**4)
                blend = np.clip((t-25)/3,0,1)
                img = cv.addWeighted(img,1-blend,np.full_like(img,(8,4,124)),blend,0)
                img = cv.copyMakeBorder(img,54,54,0,0,cv.BORDER_CONSTANT)
            else:
                img = frame(index,phase,width,height)
            enc.stdin.write(img.tobytes())
        enc.stdin.close()
        if enc.wait(): raise RuntimeError(path)

if __name__ == '__main__':
    for i, name in enumerate(names):
        img = frame(i, i*.9, 1110,600)
        cv.putText(img, name.upper(), (35,548), cv.FONT_HERSHEY_SIMPLEX,1.1,(235,235,235),2,cv.LINE_AA)
        cv.imwrite(name.lower()+'.webp',img)
    cv.imwrite('portrait.jpg',frame(2,.6,840,1120))
    cv.imwrite('eyes.jpg',frame(0,0,1280,720))
    for i, name in enumerate(['gaze','wall0','wall1','wall2','wall3','sketch']):
        video(name+'.mp4',i)
    video('film.mp4',None,36.5,720,400)
