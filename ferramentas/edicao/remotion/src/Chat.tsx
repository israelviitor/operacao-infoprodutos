import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {theme} from './theme';

// Tela de WhatsApp (PT-PT) dentro de um telemóvel. Todos os tempos em frames relativos ao início do overlay.
export type ChatMsg = {me?: boolean; text: string; at: number; del?: number; typed?: number; until?: number; hora?: string};
const f6 = {fontFamily: 'Montserrat', fontWeight: 600} as const;
const f8 = {fontFamily: 'Montserrat', fontWeight: 800} as const;

const Dots: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{display: 'flex', gap: 10, padding: '8px 4px'}}>
      {[0, 1, 2].map((i) => <div key={i} style={{width: 16, height: 16, borderRadius: 99, background: '#8696A0', transform: `translateY(${Math.sin((f - i * 4) / 3) * -6}px)`}} />)}
    </div>
  );
};

export const Phone: React.FC<{name: string; msgs: ChatMsg[]; typing?: [number, number][]; status?: string; top?: number; scale?: number}> = ({name, msgs, typing = [], status = 'online', top = 120, scale = 1}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const a = spring({frame: f, fps, config: {damping: 14, stiffness: 160}});
  const isTyping = typing.some(([s, e]) => f >= s && f < e);
  // texto a ser escrito na caixa (mensagem com typed)
  const draft = msgs.find((m) => m.typed !== undefined && f >= m.typed && f < m.at);
  const draftText = draft ? draft.text.slice(0, Math.round(interpolate(f, [draft.typed!, draft.until ?? draft.at - 3], [0, draft.text.length], {extrapolateRight: 'clamp'}))) : '';
  const visible = msgs.filter((m) => f >= m.at && !(m.del !== undefined && f >= m.del + 10));
  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: top}}>
      <div style={{width: 820, height: 900, borderRadius: 70, background: '#0B0B0B', padding: 18, boxShadow: '0 40px 100px rgba(0,0,0,.65)', transform: `translateY(${(1 - a) * 140}px) scale(${scale})`, opacity: a}}>
        <div style={{width: '100%', height: '100%', borderRadius: 54, overflow: 'hidden', background: '#EFEAE2', display: 'flex', flexDirection: 'column'}}>
          {/* cabeçalho */}
          <div style={{background: '#F0F2F5', padding: '30px 30px 22px', display: 'flex', alignItems: 'center', gap: 20, borderBottom: '2px solid #DDD'}}>
            <div style={{...f8, fontSize: 44, color: '#54656F'}}>‹</div>
            <div style={{width: 76, height: 76, borderRadius: 99, background: '#C9D3D9', display: 'flex', alignItems: 'center', justifyContent: 'center', ...f8, fontSize: 38, color: '#fff'}}>{name[0]}</div>
            <div>
              <div style={{...f8, fontSize: 40, color: '#111B21'}}>{name}</div>
              <div style={{...f6, fontSize: 28, color: isTyping ? '#00A884' : '#667781'}}>{isTyping ? 'a escrever…' : status}</div>
            </div>
          </div>
          {/* mensagens */}
          <div style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: 14, padding: '20px 24px', overflow: 'hidden'}}>
            {visible.map((m, i) => {
              const s = spring({frame: f - m.at, fps, config: {damping: 13, stiffness: 240}});
              const gone = m.del !== undefined && f >= m.del ? interpolate(f, [m.del, m.del + 10], [1, 0], {extrapolateRight: 'clamp'}) : 1;
              const shake = m.del !== undefined && f >= m.del && f < m.del + 10 ? Math.sin((f - m.del) * 2.5) * 10 : 0;
              return (
                <div key={i} style={{alignSelf: m.me ? 'flex-end' : 'flex-start', maxWidth: 640, background: m.me ? '#D9FDD3' : '#FFFFFF', borderRadius: 20, padding: '14px 20px 10px', boxShadow: '0 2px 0 rgba(0,0,0,.1)', transform: `scale(${s * gone}) translateX(${shake}px)`, transformOrigin: m.me ? '100% 100%' : '0% 100%', opacity: gone, position: 'relative'}}>
                  <div style={{...f6, fontSize: 42, color: '#111B21', lineHeight: 1.26}}>{m.text}</div>
                  <div style={{...f6, fontSize: 24, color: '#667781', textAlign: 'right', marginTop: 4}}>{m.hora ?? '23:41'} {m.me && <span style={{color: '#53BDEB', ...f8}}>✓✓</span>}</div>
                  {m.del !== undefined && f >= m.del && <div style={{position: 'absolute', left: 14, right: 14, top: '45%', height: 6, background: '#E5484D', borderRadius: 4, transform: `scaleX(${interpolate(f, [m.del, m.del + 5], [0, 1], {extrapolateRight: 'clamp'})})`, transformOrigin: '0 50%'}} />}
                </div>
              );
            })}
            {isTyping && <div style={{alignSelf: 'flex-start', background: '#fff', borderRadius: 20, padding: '10px 18px'}}><Dots /></div>}
          </div>
          {/* caixa de escrita */}
          <div style={{background: '#F0F2F5', padding: '16px 20px 26px', display: 'flex', alignItems: 'flex-end', gap: 14}}>
            <div style={{flex: 1, background: '#fff', borderRadius: 34, padding: '16px 26px', ...f6, fontSize: 36, color: draftText ? '#111B21' : '#8696A0', lineHeight: 1.25, minHeight: 40}}>{draftText ? draftText + (f % 16 < 8 ? '|' : '') : 'Mensagem'}</div>
            <div style={{width: 76, height: 76, borderRadius: 99, background: '#00A884', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <svg width="38" height="38" viewBox="0 0 24 24"><path d="M2 21 L23 12 L2 3 L2 10 L17 12 L2 14 Z" fill="#fff" /></svg>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Notificação no ecrã bloqueado
export const Notif: React.FC<{hora: string; data: string; app: string; title: string; text: string; at: number}> = ({hora, data, app, title, text, at}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const n = spring({frame: f - at, fps, config: {damping: 13, stiffness: 200}});
  return (
    <AbsoluteFill style={{alignItems: 'center', background: 'linear-gradient(180deg, rgba(10,10,20,.55), rgba(10,10,20,.15))'}}>
      <div style={{marginTop: 200, ...f6, fontSize: 40, color: '#fff', opacity: 0.9}}>{data}</div>
      <div style={{...f8, fontSize: 210, color: '#fff', lineHeight: 1, letterSpacing: -4}}>{hora}</div>
      {f >= at && (
        <div style={{marginTop: 60, width: 900, background: 'rgba(245,245,245,.92)', borderRadius: 40, padding: '26px 30px', display: 'flex', gap: 24, alignItems: 'center', transform: `translateY(${(1 - n) * -80}px) scale(${0.9 + 0.1 * n})`, opacity: n, boxShadow: '0 20px 60px rgba(0,0,0,.4)'}}>
          <div style={{width: 92, height: 92, borderRadius: 22, background: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <svg width="56" height="56" viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z" fill="#fff" /></svg>
          </div>
          <div style={{flex: 1}}>
            <div style={{display: 'flex', justifyContent: 'space-between'}}><span style={{...f8, fontSize: 34, color: '#111'}}>{title}</span><span style={{...f6, fontSize: 26, color: '#666'}}>agora</span></div>
            <div style={{...f6, fontSize: 34, color: '#222', marginTop: 4}}>{text}</div>
            <div style={{...f6, fontSize: 24, color: '#888', marginTop: 2}}>{app}</div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// Etiqueta com o nome da narradora (+ foto redonda opcional)
export const NomeTag: React.FC<{name: string; sub?: string; foto?: string; top?: number}> = ({name, sub, foto, top = 190}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const a = spring({frame: f - 4, fps, config: {damping: 12, stiffness: 200}});
  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: top}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, background: '#fff', borderRadius: 999, padding: foto ? '10px 40px 10px 10px' : '18px 48px', borderRadius: 40, boxShadow: '0 14px 40px rgba(0,0,0,.45)', transform: `scale(${a}) rotate(-2deg)`}}>
        {foto && <Img src={staticFile(foto)} style={{width: 92, height: 92, borderRadius: 99, objectFit: 'cover', border: `5px solid ${theme.yellow}`}} />}
        <div>
          <div style={{...f8, fontWeight: 900, fontSize: 58, color: theme.navyDark, lineHeight: 1}}>{name}</div>
          {sub && <div style={{...f8, fontSize: 34, color: theme.navyLight, marginTop: 6}}>{sub}</div>}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// CTA com a foto da Marta
export const CTAFoto: React.FC<{foto: string; name: string; phrase: string; button: string}> = ({foto, name, phrase, button}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const a = spring({frame: f, fps, config: {damping: 12, stiffness: 180}});
  const b = spring({frame: f - 8, fps, config: {damping: 10, stiffness: 180}});
  const pulse = 1 + 0.05 * Math.sin(f / 5);
  const shine = ((f * 22) % 1400) - 400;
  const arrow = Math.abs(Math.sin(f / 6)) * 30;
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 30%, ${theme.navyLight} 0%, ${theme.navy} 55%, ${theme.navyDark} 100%)`, alignItems: 'center'}}>
      <Img src={staticFile(foto)} style={{marginTop: 200, width: 330, height: 330, borderRadius: 999, objectFit: 'cover', objectPosition: '50% 25%', border: `10px solid ${theme.yellow}`, boxShadow: '0 30px 70px rgba(0,0,0,.55)', transform: `scale(${a})`}} />
      <div style={{marginTop: 26, ...f8, fontSize: 64, color: '#fff', transform: `scale(${a})`}}>{name}</div>
      <div style={{marginTop: 26, ...f8, fontWeight: 900, fontSize: 64, color: '#fff', textAlign: 'center', padding: '0 70px', lineHeight: 1.12, transform: `scale(${b})`}}>{phrase}</div>
      <div style={{marginTop: 40, position: 'relative', overflow: 'hidden', transform: `scale(${b * pulse})`, background: theme.yellow, color: theme.navyDark, ...f8, fontWeight: 900, fontSize: 64, padding: '26px 80px', borderRadius: 999, boxShadow: `0 0 ${40 + 20 * Math.sin(f / 5)}px rgba(255,180,200,.7)`}}>
        {button}
        <div style={{position: 'absolute', top: 0, left: shine, width: 120, height: '100%', background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,.75), rgba(255,255,255,0))', transform: 'skewX(-20deg)'}} />
      </div>
      <svg width="120" height="130" viewBox="0 0 120 130" style={{marginTop: 20 + arrow, transform: `scale(${b})`}}><path d="M60 5 V95 M20 60 L60 115 L100 60" stroke={theme.yellow} strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg>
    </AbsoluteFill>
  );
};

// Gancho "balão": uma mensagem gigante de WhatsApp (de uma amiga), centrada
export const HookBalao: React.FC<{from: string; text: string; hora: string}> = ({from, text, hora}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const a = spring({frame: f, fps, config: {damping: 10, stiffness: 200}});
  const fs = text.length < 40 ? 100 : 78;
  return (
    <>
      <AbsoluteFill style={{background: `rgba(20,8,16,${interpolate(f, [0, 6], [0, 0.45], {extrapolateRight: 'clamp'})})`}} />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', paddingBottom: 320}}>
        <div style={{position: 'relative', width: 900, background: '#fff', borderRadius: '50px 50px 50px 8px', padding: '36px 46px 26px', boxShadow: '0 30px 80px rgba(0,0,0,.55)', transform: `scale(${a}) rotate(-2deg)`, transformOrigin: '0% 100%'}}>
          <div style={{...f8, fontSize: 38, color: '#D6336C'}}>{from}</div>
          <div style={{...f8, fontWeight: 900, fontSize: fs, color: '#111B21', lineHeight: 1.12, marginTop: 8}}>{text}</div>
          <div style={{...f6, fontSize: 30, color: '#667781', textAlign: 'right', marginTop: 10}}>{hora}</div>
          <svg width="60" height="50" viewBox="0 0 60 50" style={{position: 'absolute', left: -26, bottom: 0}}><path d="M60 0 L60 50 L0 50 Q30 40 60 0 Z" fill="#fff" /></svg>
        </div>
      </AbsoluteFill>
    </>
  );
};
