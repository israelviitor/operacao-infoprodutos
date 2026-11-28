import numpy as np, wave
SR=44100
def save(n,x):
    x=np.clip(x/np.max(np.abs(x))*0.9,-1,1); d=(x*32767).astype(np.int16)
    with wave.open(f'/home/user/edicao/remotion/public/sfx/{n}.wav','wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(d.tobytes())
t=lambda s: np.linspace(0,s,int(SR*s),endpoint=False)
rng=np.random.default_rng(1)
a=t(0.7); save('impact', np.sin(2*np.pi*(90*np.exp(-a*6)+40)*a)*np.exp(-a*5)+0.4*rng.normal(size=a.size)*np.exp(-a*30))
a=t(0.12); save('pop', np.sin(2*np.pi*(400+1800*a/0.12)*a)*np.exp(-a*35))
a=t(1.6); save('boom', (np.sin(2*np.pi*48*a)+0.5*np.sin(2*np.pi*72*a))*np.exp(-a*2.5)*(1-np.exp(-a*200)))
a=t(1.2); save('ding', sum(np.sin(2*np.pi*f*a)*g for f,g in [(1568,1),(3136,.4),(4704,.15)])*np.exp(-a*4))
a=t(0.05); save('tick', np.sin(2*np.pi*2500*a)*np.exp(-a*120))
# Variações de abertura (regra de 28/11)
a=t(0.9); n=rng.normal(size=a.size); f0=np.cumsum(np.interp(a,[0,0.9],[300,3000]))/SR
save('whoosh', np.convolve(n,np.ones(30)/30,'same')*np.sin(np.pi*a/0.9)**2*(0.6+0.4*np.sin(2*np.pi*f0)))
a=t(1.4); bells=sum(np.sin(2*np.pi*f*a)*np.exp(-a*g) for f,g in [(2093,5),(2637,6),(3136,7),(4186,9)])
jingle=np.zeros_like(a)
for k in range(6): st=int(SR*k*0.07); L=int(SR*0.25); jingle[st:st+L]+=rng.normal(size=L)*np.exp(-np.linspace(0,8,L))*0.5
save('sinos', bells*0.6+np.convolve(jingle,[1,-0.95],'same'))
a=t(1.0); save('riser', np.sin(2*np.pi*np.cumsum(np.interp(a,[0,1],[120,900]))/SR)*np.interp(a,[0,0.9,1],[0,1,0])+0.25*rng.normal(size=a.size)*np.interp(a,[0,0.9,1],[0,1,0]))
a=t(0.9); sp=np.zeros_like(a)
for k,fq in enumerate([1568,2093,2637,3136,4186]): st=int(SR*k*0.06); L=int(SR*0.5); sp[st:st+L]+=np.sin(2*np.pi*fq*np.arange(L)/SR)*np.exp(-np.arange(L)/SR*9)
save('brilho', sp)
a=t(1.6); save('carrilhao', sum(np.sin(2*np.pi*f*a)*np.exp(-a*2.2)*g for f,g in [(784,1),(1175,.6),(1568,.35)]) + np.concatenate([np.zeros(int(SR*0.25)), (sum(np.sin(2*np.pi*f*a)*np.exp(-a*2.2)*g for f,g in [(988,1),(1480,.5)]))[:a.size-int(SR*0.25)]]))
