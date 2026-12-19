import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {theme} from './theme';
import {t, brandImg, brandName, brandTags} from './i18n';

const font = {fontFamily: theme.font, fontWeight: 900} as const;
const useSpring = (delay = 0, damping = 12) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: f - delay, fps, config: {damping, stiffness: 180}});
};

// Gancho: título gigante + linha em caixa de destaque
export const HookTitle: React.FC<{lines: string[]; highlight: string; highlightFrom?: number; panel?: boolean}> = ({lines, highlight, highlightFrom = 8, panel = false}) => {
  const a = useSpring(0, 11);
  const b = useSpring(highlightFrom, 10);
  const size = Math.min(96, ...lines.map((l) => Math.floor(940 / (l.length * 0.74))));
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', padding: 60, marginTop: -120}}>
      {panel && <div style={{position: 'absolute', left: 40, right: 40, top: '50%', height: 860, marginTop: -560, borderRadius: 40, background: 'rgba(15,22,56,.86)', opacity: a, border: `5px solid ${theme.yellow}`}} />}
      <div style={{transform: `scale(${0.6 + 0.4 * a})`, opacity: a, textAlign: 'center'}}>
        {lines.map((l, i) => (
          <div key={i} style={{...font, fontSize: size, whiteSpace: 'nowrap', lineHeight: 1.04, color: theme.white, WebkitTextStroke: `14px ${theme.navyDark}`, paintOrder: 'stroke fill', textShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
            {l}
          </div>
        ))}
      </div>
      <div style={{marginTop: 34, transform: `rotate(-3deg) scale(${b})`, background: theme.yellow, color: theme.navyDark, ...font, fontSize: Math.min(80, ...highlight.split('|').map((h) => Math.floor(880 / (h.length * 0.74)))), whiteSpace: 'nowrap', padding: '10px 34px', borderRadius: 20, boxShadow: '0 12px 0 rgba(0,0,0,.35)', textAlign: 'center', lineHeight: 1.08}}>
        {highlight.split('|').map((h, i) => <div key={i}>{h}</div>)}
      </div>
    </AbsoluteFill>
  );
};

// Selo no topo (pílula com borda)
export const Selo: React.FC<{text: string}> = ({text}) => {
  const a = useSpring(0, 12);
  return (
    <AbsoluteFill style={{top: 250, alignItems: 'center', height: 'auto'}}>
      <div style={{transform: `translateY(${(1 - a) * -60}px) scale(${a})`, ...font, fontSize: Math.min(50, Math.floor(900 / (text.length * 0.74))), whiteSpace: 'nowrap', color: theme.white, background: 'rgba(15,22,56,.85)', border: `5px solid ${theme.yellow}`, padding: '14px 36px', borderRadius: 999}}>
        {text}
      </div>
    </AbsoluteFill>
  );
};

// Lista: itens entram um a um (frames relativos ao início do bloco)
export const Checklist: React.FC<{items: {text: string; at: number}[]; mark: '✓' | '✕'; size?: number}> = ({items, mark, size = 80}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill style={{display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 34}}>
      {items.map((it, i) => {
        const s = spring({frame: f - it.at, fps, config: {damping: 11, stiffness: 200}});
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 26, width: 900, transform: `scale(${0.5 + 0.5 * s})`, opacity: Math.min(1, s * 1.5), background: 'rgba(15,22,56,.88)', border: `5px solid ${theme.yellow}`, borderRadius: 28, padding: '22px 34px'}}>
            <div style={{width: 92, height: 92, borderRadius: 999, background: mark === '✓' ? theme.yellow : '#E5484D', color: theme.navyDark, ...font, fontSize: 64, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{mark}</div>
            <div style={{...font, fontSize: size, color: theme.white, lineHeight: 1.05}}>{it.text}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// Revelação da marca: fundo na cor da marca + mockup do Básico
export const BrandReveal: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const a = useSpring(0, 10);
  const t = useSpring(6, 12);
  const kb = interpolate(f, [0, dur], [1, 1.06]);
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 40%, ${theme.navyLight ?? theme.navy} 0%, ${theme.navy} 55%, ${theme.navyDark} 100%)`, alignItems: 'center'}}>
      <div style={{marginTop: 230, transform: `scale(${t})`, ...font, fontSize: 96, color: theme.white, textAlign: 'center', lineHeight: 1}}>
        {brandName()[0]}<br />
        <span style={{color: theme.yellow}}>{brandName()[1]}</span>
      </div>
      {brandImg() ? (
        <Img src={staticFile(brandImg())} style={{width: 880, marginTop: 50, borderRadius: 24, transform: `scale(${a * kb}) rotate(${(1 - a) * -8}deg)`, boxShadow: '0 40px 90px rgba(0,0,0,.6)'}} />
      ) : (
        <div style={{marginTop: 70, display: 'flex', flexDirection: 'column', gap: 26, alignItems: 'center', transform: `scale(${a * kb})`}}>
          {brandTags().map((tg, i) => <div key={i} style={{...font, fontSize: 64, color: theme.navyDark, background: i % 2 ? theme.white : theme.yellow, padding: '16px 44px', borderRadius: 22, transform: `rotate(${i % 2 ? 2 : -2}deg)`, boxShadow: '0 12px 0 rgba(0,0,0,.3)'}}>{tg}</div>)}
        </div>
      )}
    </AbsoluteFill>
  );
};

const Panel: React.FC<{children: React.ReactNode; top?: number}> = ({children, top}) => (
  <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', ...(top ? {justifyContent: 'flex-start', paddingTop: top} : {})}}>{children}</AbsoluteFill>
);

// Contador que sobe até o valor
export const Counter: React.FC<{to: number; label: string; dur?: number}> = ({to, label, dur = 24}) => {
  const f = useCurrentFrame();
  const a = useSpring(0, 12);
  const n = Math.round(interpolate(f, [0, dur], [0, to], {extrapolateRight: 'clamp', easing: (x) => 1 - Math.pow(1 - x, 3)}));
  const done = f >= dur;
  return (
    <Panel>
      <div style={{transform: `scale(${a})`, display: 'flex', flexDirection: 'column', alignItems: 'center', background: theme.navyDark + 'E6', border: `6px solid ${theme.yellow}`, borderRadius: 40, padding: '30px 70px', marginTop: -140}}>
        <div style={{...font, fontSize: 300, lineHeight: 1, color: theme.yellow, transform: `scale(${done ? 1 + 0.06 * Math.sin((f - dur) / 3) * Math.exp(-(f - dur) / 12) : 1})`}}>{n}</div>
        <div style={{...font, fontSize: 64, color: theme.white, textAlign: 'center', maxWidth: 820}}>{label}</div>
      </div>
    </Panel>
  );
};

// Pílulas que entram uma a uma (ex.: 3º, 4º, 5º ANO)
export const Badges: React.FC<{items: {text: string; at: number}[]; title?: string}> = ({items, title}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = useSpring(0, 14);
  return (
    <Panel>
      <div style={{marginTop: -140, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30, background: 'rgba(15,22,56,.9)', border: `6px solid ${theme.yellow}`, borderRadius: 40, padding: '34px 44px', transform: `scale(${0.7 + 0.3 * t})`, opacity: t}}>
        {title && <div style={{...font, fontSize: 70, color: theme.white, }}>{title}</div>}
        <div style={{display: 'flex', gap: 24}}>
          {items.map((it, i) => {
            const s = spring({frame: f - it.at, fps, config: {damping: 10, stiffness: 220}});
            return (
              <div key={i} style={{transform: `scale(${s}) rotate(${(i - 1) * 3}deg)`, background: i % 2 ? theme.white : theme.yellow, color: theme.navyDark, ...font, fontSize: 110, padding: '18px 34px', borderRadius: 28, boxShadow: '0 12px 0 rgba(0,0,0,.35)'}}>
                {it.text}
              </div>
            );
          })}
        </div>
      </div>
    </Panel>
  );
};

// 3 níveis de dificuldade: ★ / ★★ / ★★★
export const Stars: React.FC<{gap?: number}> = ({gap = 7}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <Panel>
      <div style={{marginTop: -140, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22}}>
        {[1, 2, 3].map((n, i) => {
          const s = spring({frame: f - i * gap, fps, config: {damping: 11, stiffness: 200}});
          return (
            <div key={n} style={{transform: `scale(${s})`, display: 'flex', alignItems: 'center', gap: 26, background: 'rgba(15,22,56,.88)', border: `5px solid ${theme.yellow}`, borderRadius: 26, padding: '14px 40px', width: 760}}>
              <div style={{fontSize: 80, color: theme.yellow, letterSpacing: 6, width: 300}}>{'★'.repeat(n)}</div>
              <div style={{...font, fontSize: 64, color: theme.white}}>{t('level')} {n}</div>
            </div>
          );
        })}
        <div style={{...font, fontSize: 60, color: theme.navyDark, background: theme.yellow, padding: '8px 30px', borderRadius: 16, transform: `rotate(-2deg) scale(${spring({frame: f - 3 * gap, fps, config: {damping: 12}})})`}}>{t('levels')}</div>
      </div>
    </Panel>
  );
};

// Etiqueta de preço que sobe e desce
export const PriceTag: React.FC<{price: string; at: number; label?: string}> = ({price, at, label = t('only')}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - at, fps, config: {damping: 9, stiffness: 160}});
  const bob = Math.sin((f - at) / 8) * 8;
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 300}}>
      <div style={{transform: `translateY(${(1 - s) * 300 + (f > at ? bob : 0)}px) rotate(-4deg)`, opacity: s, background: theme.yellow, borderRadius: 32, padding: '18px 56px', boxShadow: '0 18px 0 rgba(0,0,0,.35)', textAlign: 'center'}}>
        <div style={{...font, fontSize: 44, color: theme.navyDark}}>{label}</div>
        <div style={{...font, fontSize: 150, lineHeight: 1, color: theme.navyDark}}>{price}</div>
      </div>
    </AbsoluteFill>
  );
};

// Texto grande de virada ("SÓ QUE EXISTE UM DETALHE...", "NÃO É.")
export const BigText: React.FC<{text: string; sub?: string}> = ({text, sub}) => {
  const a = useSpring(0, 9);
  const b = useSpring(6, 12);
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', padding: 70, background: 'rgba(15,22,56,.55)'}}>
      <div style={{transform: `scale(${0.4 + 0.6 * a})`, ...font, fontSize: 120, lineHeight: 1.02, color: theme.white, textAlign: 'center', WebkitTextStroke: `14px ${theme.navyDark}`, paintOrder: 'stroke fill', marginTop: -140}}>{text}</div>
      {sub && <div style={{marginTop: 30, transform: `rotate(-3deg) scale(${b})`, ...font, fontSize: 76, color: theme.navyDark, background: theme.yellow, padding: '8px 34px', borderRadius: 18}}>{sub}</div>}
    </AbsoluteFill>
  );
};

// Comparativo A ≠ B
export const Versus: React.FC<{a: string; b: string; atB: number}> = ({a, b, atB}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const sa = spring({frame: f, fps, config: {damping: 11}});
  const sb = spring({frame: f - atB, fps, config: {damping: 11}});
  const box = (txt: string, s: number, bg: string, fg: string) => (
    <div style={{transform: `scale(${s})`, background: bg, color: fg, ...font, fontSize: 82, padding: '26px 40px', borderRadius: 30, width: 820, textAlign: 'center', boxShadow: '0 14px 0 rgba(0,0,0,.35)'}}>{txt}</div>
  );
  return (
    <Panel>
      <div style={{marginTop: -140, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18}}>
        {box(a, sa, theme.white, theme.navyDark)}
        <div style={{...font, fontSize: 150, color: theme.yellow, transform: `scale(${sb})`, WebkitTextStroke: `10px ${theme.navyDark}`, paintOrder: 'stroke fill', lineHeight: 1}}>≠</div>
        {box(b, sb, theme.yellow, theme.navyDark)}
      </div>
    </Panel>
  );
};

// "É de mais ou de vezes?" → chute em × → era ÷
export const OpCard: React.FC<{chuteAt: number; certoAt: number}> = ({chuteAt, certoAt}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const sp = (d: number) => spring({frame: f - d, fps, config: {damping: 10, stiffness: 200}});
  const op = (sym: string, i: number, state: 'idle' | 'errado' | 'certo') => {
    const bg = state === 'errado' ? '#E5484D' : state === 'certo' ? '#2EB872' : theme.white;
    return (
      <div key={sym} style={{transform: `scale(${sp(i * 5)}) ${state === 'errado' ? `rotate(${Math.sin(f / 2) * 3}deg)` : ''}`, width: 250, height: 250, borderRadius: 40, background: bg, color: state === 'idle' ? theme.navyDark : theme.white, ...font, fontSize: 190, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 14px 0 rgba(0,0,0,.35)'}}>
        {sym}
      </div>
    );
  };
  const showCerto = f >= certoAt;
  return (
    <Panel>
      <div style={{marginTop: -160, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34}}>
        <div style={{...font, fontSize: 62, whiteSpace: 'nowrap', color: theme.white, WebkitTextStroke: `10px ${theme.navyDark}`, paintOrder: 'stroke fill'}}>"É DE MAIS OU DE VEZES?"</div>
        <div style={{display: 'flex', gap: 34}}>
          {op('+', 0, 'idle')}
          {op('×', 1, f >= chuteAt ? 'errado' : 'idle')}
          {showCerto && op('÷', 2, 'certo')}
        </div>
        {f >= chuteAt && !showCerto && <div style={{...font, fontSize: 70, color: theme.white, background: '#E5484D', padding: '6px 28px', borderRadius: 16, transform: `scale(${sp(chuteAt)})`}}>METADE CHUTA VEZES</div>}
        {showCerto && <div style={{...font, fontSize: 70, color: theme.navyDark, background: theme.yellow, padding: '6px 28px', borderRadius: 16, transform: `scale(${sp(certoAt)})`}}>ERA DE DIVIDIR</div>}
      </div>
    </Panel>
  );
};

// CTA final: tela da marca + frase + preço + botão pulsando com brilho + seta
export const CTA: React.FC<{phrase: string; price?: string; priceAt?: number}> = ({phrase, price, priceAt = 0}) => {
  const f = useCurrentFrame();
  const a = useSpring(0, 12);
  const b = useSpring(8, 10);
  const pulse = 1 + 0.05 * Math.sin(f / 5);
  const shine = ((f * 22) % 1400) - 400;
  const arrow = Math.abs(Math.sin(f / 6)) * 30;
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 35%, ${theme.navyLight ?? theme.navy} 0%, ${theme.navy} 55%, ${theme.navyDark} 100%)`, alignItems: 'center'}}>
      <div style={{marginTop: 210, display: 'flex', alignItems: 'center', gap: 18, transform: `scale(${a})`}}>
        <Lupa size={100} />
        <div style={{...font, fontSize: 76, color: theme.white, lineHeight: 0.95}}>
          {brandName()[0]}<br /><span style={{color: theme.yellow}}>{brandName()[1]}</span>
        </div>
      </div>
      {brandImg() ? (
        <Img src={staticFile(brandImg())} style={{width: 560, marginTop: 34, borderRadius: 20, transform: `scale(${a})`, boxShadow: '0 30px 70px rgba(0,0,0,.6)'}} />
      ) : (
        <div style={{marginTop: 40, display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'center', transform: `scale(${a})`}}>
          {brandTags().map((tg, i) => <div key={i} style={{...font, fontSize: 52, color: theme.navyDark, background: i % 2 ? theme.white : theme.yellow, padding: '12px 36px', borderRadius: 18}}>{tg}</div>)}
        </div>
      )}
      <div style={{marginTop: 34, ...font, fontSize: 66, color: theme.white, textAlign: 'center', padding: '0 60px', transform: `scale(${b})`}}>{phrase}</div>
      {price && f >= priceAt && <div style={{marginTop: 10, ...font, fontSize: 120, color: theme.yellow, transform: `scale(${spring({frame: f - priceAt, fps: 30, config: {damping: 9, stiffness: 220}})})`, lineHeight: 1.05}}>{price}</div>}
      <div style={{marginTop: 26, position: 'relative', overflow: 'hidden', transform: `scale(${b * pulse})`, background: theme.yellow, color: theme.navyDark, ...font, fontSize: 58, whiteSpace: 'nowrap', padding: '24px 64px', borderRadius: 999, boxShadow: `0 0 ${40 + 20 * Math.sin(f / 5)}px rgba(255,200,30,.7)`}}>
        {t('cta')}
        <div style={{position: 'absolute', top: 0, left: shine, width: 120, height: '100%', background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,.75), rgba(255,255,255,0))', transform: 'skewX(-20deg)'}} />
      </div>
      <svg width="120" height="130" viewBox="0 0 120 130" style={{marginTop: 20 + arrow, transform: `scale(${b})`}}><path d="M60 5 V95 M20 60 L60 115 L100 60" stroke={theme.yellow} strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg>
    </AbsoluteFill>
  );
};

export const Lupa: React.FC<{size?: number; color?: string}> = ({size = 60, color = theme.yellow}) => (
  <svg width={size} height={size} viewBox="0 0 100 100"><circle cx="40" cy="40" r="28" stroke={color} strokeWidth="12" fill="none" /><path d="M61 61 L90 90" stroke={color} strokeWidth="14" strokeLinecap="round" /></svg>
);

// Folha de continhas sobre a mesa: X vermelhos e riscos aparecendo (frames relativos)
export const Continhas: React.FC<{marks: {at: number; kind: 'x' | 'risco'; row: number}[]}> = ({marks}) => {
  const f = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const rows = ['23 + 14 = 37', '48 − 19 = 29', '6 × 7 = 42', '56 ÷ 8 = 7', '35 + 27 = 52', '9 × 6 = 54', '81 − 46 = 35', '72 ÷ 9 = 8'];
  const kb = interpolate(f, [0, durationInFrames], [1.02, 1.1]);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, #8a5a34 0%, #5c3a20 60%, #3a2414 100%)'}}>
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', transform: `scale(${kb})`}}>
        <div style={{width: 820, height: 1240, marginTop: -60, background: '#FBFAF5', borderRadius: 10, transform: 'rotate(-4deg)', boxShadow: '0 40px 90px rgba(0,0,0,.55)', padding: '70px 70px 0 110px', position: 'relative',
          backgroundImage: 'repeating-linear-gradient(180deg, transparent 0 128px, #B9D3EE 128px 131px)', backgroundPositionY: 40}}>
          <div style={{position: 'absolute', left: 80, top: 0, bottom: 0, width: 4, background: '#F2A3A3'}} />
          <div style={{...font, fontWeight: 800, fontSize: 40, color: '#3B4A6B', marginBottom: 24}}>{t('sheet')}</div>
          {rows.map((r, i) => {
            const ms = marks.filter((m) => m.row === i && f >= m.at);
            return (
              <div key={i} style={{position: 'relative', height: 131, display: 'flex', alignItems: 'center', fontFamily: theme.font, fontWeight: 800, fontSize: 64, color: '#2B2F3A', letterSpacing: 2}}>
                <span style={{opacity: 0.85}}>{i + 1}) {r}</span>
                {ms.map((m, k) => {
                  const s = spring({frame: f - m.at, fps, config: {damping: 9, stiffness: 260}});
                  return m.kind === 'x' ? (
                    <svg key={k} width="150" height="150" viewBox="0 0 100 100" style={{position: 'absolute', right: 10, top: -10, transform: `scale(${s}) rotate(-8deg)`}}>
                      <path d="M15 15 L85 85 M85 15 L15 85" stroke="#E0282E" strokeWidth="14" strokeLinecap="round" />
                    </svg>
                  ) : (
                    <svg key={k} width="640" height="60" viewBox="0 0 640 60" style={{position: 'absolute', left: -10, top: 36}}>
                      <path d="M5 35 C 120 15, 220 50, 330 25 S 540 45, 635 20" stroke="#E0282E" strokeWidth="9" fill="none" strokeLinecap="round" strokeDasharray="700" strokeDashoffset={700 * (1 - s)} />
                    </svg>
                  );
                })}
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Palavra-código se formando: letras entram; a errada fica vermelha e depois vira a certa
export const CodeWord: React.FC<{word: string; wrong: {idx: number; letter: string; fixAt: number}; at: number[]}> = ({word, wrong, at}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tIn = spring({frame: f, fps, config: {damping: 12}});
  const fixed = f >= wrong.fixAt;
  const done = fixed ? spring({frame: f - wrong.fixAt, fps, config: {damping: 10}}) : 0;
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'flex-start', paddingTop: 330}}>
      <div style={{transform: `scale(${tIn})`, background: 'rgba(15,22,56,.92)', border: `6px solid ${theme.yellow}`, borderRadius: 36, padding: '30px 44px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}>
        <div style={{...font, fontSize: 54, color: theme.yellow, letterSpacing: 3}}>{t('code')}</div>
        <div style={{display: 'flex', gap: 20}}>
          {word.split('').map((ch, i) => {
            const show = f >= at[i];
            const s = spring({frame: f - at[i], fps, config: {damping: 9, stiffness: 240}});
            const isWrong = i === wrong.idx && !fixed;
            const letter = isWrong ? wrong.letter : ch;
            const bg = isWrong ? '#E5484D' : fixed ? '#2EB872' : theme.white;
            return (
              <div key={i} style={{width: 150, height: 170, borderRadius: 22, background: show ? bg : 'rgba(255,255,255,.12)', border: '4px dashed rgba(255,255,255,.35)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                ...font, fontSize: 120, color: isWrong || fixed ? theme.white : theme.navyDark, transform: `scale(${show ? 0.6 + 0.4 * s : 1}) ${isWrong ? `rotate(${Math.sin(f / 2) * 4}deg)` : ''}`}}>
                {show ? letter : ''}
              </div>
            );
          })}
        </div>
        <div style={{...font, fontSize: 46, color: theme.white, opacity: f >= at[at.length - 1] ? 1 : 0, height: 56}}>
          {fixed ? <span style={{color: '#46D98F', transform: `scale(${done})`, display: 'inline-block'}}>{t('fit')}</span> : <span style={{color: '#FF8A8E'}}>{t('noFit')}</span>}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Desenho de barras (bar model): a barra do total aparece, depois as partes e o "?"
export const BarModel: React.FC<{total: string; parts: {label: string; w: number; color?: string; at: number; q?: boolean}[]; answer?: {text: string; at: number}; title?: string}> = ({total, parts, answer, title}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const W = 860;
  const grow = interpolate(f, [0, 14], [0, 1], {extrapolateRight: 'clamp'});
  const tIn = spring({frame: f - 4, fps, config: {damping: 12}});
  let x = 0;
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
      <div style={{marginTop: -220, background: 'rgba(255,255,255,.96)', borderRadius: 34, padding: '40px 50px 54px', boxShadow: '0 30px 80px rgba(0,0,0,.5)', transform: `scale(${0.7 + 0.3 * tIn})`, opacity: tIn}}>
        {title && <div style={{...font, fontSize: 46, color: theme.navyDark, textAlign: 'center', marginBottom: 96}}>{title}</div>}
        <div style={{position: 'relative', width: W, height: answer ? 300 : 230}}>
          {/* chave do total */}
          <div style={{position: 'absolute', top: 0, left: 0, width: W * grow, borderTop: `6px solid ${theme.navyDark}`, height: 30, borderLeft: `6px solid ${theme.navyDark}`, borderRight: grow > 0.98 ? `6px solid ${theme.navyDark}` : 'none'}} />
          <div style={{position: 'absolute', top: -70, width: W, textAlign: 'center', ...font, fontSize: 64, color: theme.navyDark, opacity: grow}}>{total}</div>
          <div style={{position: 'absolute', top: 60, left: 0, width: W * grow, height: 150, border: `6px solid ${theme.navyDark}`, borderRadius: 10, background: '#EAF0FF'}} />
          {parts.map((p, i) => {
            const s = spring({frame: f - p.at, fps, config: {damping: 11, stiffness: 200}});
            const left = x; x += p.w;
            const qPulse = p.q ? 1 + 0.08 * Math.sin((f - p.at) / 4) : 1;
            return f >= p.at ? (
              <div key={i} style={{position: 'absolute', top: 60, left: W * left, width: W * p.w, height: 150, background: p.color ?? (p.q ? '#FFE08A' : '#9FD9C9'), border: `6px solid ${theme.navyDark}`, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: s, transform: `scaleY(${0.6 + 0.4 * s})`}}>
                <span style={{...font, fontSize: p.q ? 110 : 76, color: theme.navyDark, transform: `scale(${qPulse})`}}>{p.label}</span>
              </div>
            ) : null;
          })}
          {answer && f >= answer.at && (
            <div style={{position: 'absolute', top: 236, width: W, textAlign: 'center', ...font, fontSize: 64, color: '#1F8A5B', transform: `scale(${spring({frame: f - answer.at, fps, config: {damping: 10}})})`}}>{answer.text}</div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Gancho "cinético": cada palavra entra quando é falada (pop), palavras fortes em amarelo,
// fundo escurecido e caixa de destaque que entra com tremor e se preenche palavra a palavra.
export const HookKinetic: React.FC<{lines: string[]; times: number[]; emph: string[]; hl: string[]; hlTimes: number[]; dimMax?: number}> = ({lines, times, emph, hl, hlTimes, dimMax = 0.5}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const dim = interpolate(f, [0, 6], [0, dimMax], {extrapolateRight: 'clamp'});
  const size = Math.min(150, ...lines.map((l) => Math.floor(1000 / (l.length * 0.7))));
  const hlSize = Math.min(92, ...hl.map((l) => Math.floor(760 / (l.length * 0.72))));
  let k = 0;
  const word = (w: string, at: number, key: string, color: string, fs: number, stroke: number) => {
    const s = spring({frame: f - at, fps, config: {damping: 9, stiffness: 260}});
    const on = f >= at;
    return (
      <span key={key} style={{display: 'inline-block', margin: '0 12px', opacity: on ? 1 : 0, transform: `scale(${on ? 1.5 - 0.5 * s : 0.5}) rotate(${on ? (1 - s) * -6 : 0}deg)`, ...font, fontSize: fs, lineHeight: 1.02, color,
        WebkitTextStroke: stroke ? `${stroke}px ${theme.navyDark}` : undefined, paintOrder: 'stroke fill', textShadow: stroke ? '0 12px 30px rgba(0,0,0,.7)' : undefined}}>{w}</span>
    );
  };
  const hlStart = hlTimes.length ? Math.round(hlTimes[0] * fps) : 1e9;
  const box = spring({frame: f - hlStart, fps, config: {damping: 11, stiffness: 220}});
  const shake = f >= hlStart && f < hlStart + 10 ? Math.sin((f - hlStart) * 2.4) * 5 * (1 - (f - hlStart) / 10) : 0;
  let j = 0;
  return (
    <>
      <AbsoluteFill style={{background: `rgba(10,14,40,${dim})`}} />
      <AbsoluteFill style={{justifyContent: 'flex-start', alignItems: 'center', padding: '430px 30px 0'}}>
        <div style={{textAlign: 'center'}}>
          {lines.map((l, li) => (
            <div key={li}>
              {l.split(' ').map((w, wi) => {
                const at = Math.round((times[k++] ?? 0) * fps);
                const isEmph = emph.includes(w.replace(/[^A-Za-zÀ-ú0-9']/g, ''));
                return word(w, at, `${li}-${wi}`, isEmph ? theme.yellow : theme.white, size, 16);
              })}
            </div>
          ))}
        </div>
        {f >= hlStart && (
          <div style={{marginTop: 40, background: theme.yellow, borderRadius: 24, padding: '14px 30px', transform: `rotate(${-3 + shake}deg) scale(${box})`, boxShadow: '0 14px 0 rgba(0,0,0,.4), 0 0 60px rgba(255,200,30,.55)', textAlign: 'center'}}>
            {hl.map((l, li) => (
              <div key={li}>{l.split(' ').map((w, wi) => word(w, Math.round((hlTimes[j++] ?? 0) * fps), `h${li}-${wi}`, theme.navyDark, hlSize, 0))}</div>
            ))}
          </div>
        )}
      </AbsoluteFill>
    </>
  );
};

// Etiqueta de encomenda (papel kraft com barbante)
export const Etiqueta: React.FC<{title: string; lines: string[]}> = ({title, lines}) => {
  const a = useSpring(0, 9);
  const f = useCurrentFrame();
  const sway = Math.sin(f / 10) * 2;
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
      <div style={{marginTop: -260, position: 'relative', transform: `scale(${a}) rotate(${-5 + sway}deg)`, transformOrigin: '50% -40px'}}>
        <div style={{position: 'absolute', left: '50%', top: -120, width: 6, height: 120, background: '#C0392B', marginLeft: -3}} />
        <div style={{width: 720, background: '#D9B98C', borderRadius: 30, padding: '70px 50px 46px', boxShadow: '0 30px 70px rgba(0,0,0,.55)', border: '6px dashed rgba(90,60,30,.45)', textAlign: 'center', position: 'relative'}}>
          <div style={{position: 'absolute', top: 18, left: '50%', marginLeft: -26, width: 52, height: 52, borderRadius: 99, background: '#F3E6D0', border: '6px solid #8C6A3F'}} />
          <div style={{...font, fontSize: 70, color: '#7A1F1A', letterSpacing: 2}}>{title}</div>
          {lines.map((l, i) => <div key={i} style={{...font, fontWeight: 800, fontSize: 50, color: '#3A2A18', marginTop: 14}}>{l}</div>)}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Conversa de WhatsApp (mensagens entram uma a uma)
export const WhatsCard: React.FC<{header: string; msgs: {me?: boolean; text: string; at: number}[]}> = ({header, msgs}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const a = useSpring(0, 12);
  return (
    <AbsoluteFill style={{justifyContent: 'flex-start', alignItems: 'center', paddingTop: 300}}>
      <div style={{width: 860, borderRadius: 40, overflow: 'hidden', background: '#ECE5DD', boxShadow: '0 30px 80px rgba(0,0,0,.55)', transform: `scale(${a})`}}>
        <div style={{background: '#075E54', color: '#fff', ...font, fontWeight: 800, fontSize: 46, padding: '26px 36px'}}>{header}</div>
        <div style={{padding: '26px 28px 34px', display: 'flex', flexDirection: 'column', gap: 18, minHeight: 200}}>
          {msgs.map((m, i) => {
            const s = spring({frame: f - m.at, fps, config: {damping: 12, stiffness: 220}});
            return f >= m.at ? (
              <div key={i} style={{alignSelf: m.me ? 'flex-end' : 'flex-start', maxWidth: 680, background: m.me ? '#DCF8C6' : '#fff', borderRadius: 22, padding: '16px 24px', fontFamily: theme.font, fontWeight: 800, fontSize: 42, color: '#1B1B1B', lineHeight: 1.25, transform: `scale(${s})`, transformOrigin: m.me ? '100% 100%' : '0% 100%', boxShadow: '0 3px 0 rgba(0,0,0,.12)'}}>{m.text}</div>
            ) : null;
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Conta na tela: linhas entram uma a uma; a última em destaque. Etiqueta opcional ("EXEMPLO").
export const Conta: React.FC<{rows: {text: string; at: number; big?: boolean}[]; tag?: string}> = ({rows, tag}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const a = useSpring(0, 12);
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
      <div style={{marginTop: -220, background: 'rgba(255,255,255,.97)', borderRadius: 36, padding: '40px 60px', minWidth: 760, textAlign: 'center', boxShadow: '0 30px 80px rgba(0,0,0,.55)', transform: `scale(${a})`, position: 'relative'}}>
        {tag && <div style={{position: 'absolute', top: -30, right: 30, ...font, fontSize: 36, color: theme.navyDark, background: theme.yellow, padding: '6px 20px', borderRadius: 12}}>{tag}</div>}
        {rows.map((r, i) => {
          const s = spring({frame: f - r.at, fps, config: {damping: 10, stiffness: 220}});
          return f >= r.at ? (
            <div key={i} style={{...font, fontSize: r.big ? 120 : 70, color: r.big ? theme.navy : theme.navyDark, lineHeight: 1.15, transform: `scale(${s})`, borderTop: r.big ? `6px solid ${theme.navyDark}` : undefined, marginTop: r.big ? 14 : 0, paddingTop: r.big ? 10 : 0}}>{r.text}</div>
          ) : <div key={i} style={{height: r.big ? 160 : 80}} />;
        })}
      </div>
    </AbsoluteFill>
  );
};

// ===== Variações de gancho (regra 28/11: cada vídeo do lote com um design) =====
const popIn = (f: number, at: number, fps: number, damping = 10) => spring({frame: f - at, fps, config: {damping, stiffness: 240}});
const Dim: React.FC<{v: number}> = ({v}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background: `rgba(8,20,14,${interpolate(f, [0, 6], [0, v], {extrapolateRight: 'clamp'})})`}} />;
};
const big = (fs: number, color: string, stroke = 14) => ({...font, fontSize: fs, lineHeight: 1.0, color, WebkitTextStroke: stroke ? `${stroke}px ${theme.navyDark}` : undefined, paintOrder: 'stroke fill', textShadow: '0 14px 34px rgba(0,0,0,.75)'} as const);

// 1) Só a frase mais forte, gigante, cada linha bate quando é falada
export const HookPunch: React.FC<{lines: string[]; at: number[]; emph: string[]; dim?: number}> = ({lines, at, emph, dim = 0.35}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const fs = Math.min(170, ...lines.map((l) => Math.floor(880 / (l.length * 0.72))));
  return (
    <>
      <Dim v={dim} />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', paddingBottom: 260}}>
        {lines.map((l, i) => {
          const s = popIn(f, at[i], fps, 9);
          return f >= at[i] ? (
            <div key={i} style={{transform: `scale(${2.2 - 1.2 * s})`, opacity: Math.min(1, s * 2), textAlign: 'center'}}>
              {l.split(' ').map((w, k) => <span key={k} style={{...big(fs, emph.includes(w) ? theme.yellow : theme.white, 16), margin: '0 10px', display: 'inline-block'}}>{w}</span>)}
            </div>
          ) : <div key={i} style={{height: fs}} />;
        })}
      </AbsoluteFill>
    </>
  );
};

// 2) Stickers (caixas brancas/amarelas inclinadas, texto escuro)
export const HookSticker: React.FC<{items: {text: string; at: number; yellow?: boolean; size?: number; rot?: number}[]; dim?: number}> = ({items, dim = 0.2}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <>
      <Dim v={dim} />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', paddingBottom: 300, gap: 26}}>
        {items.map((it, i) => {
          const s = popIn(f, it.at, fps, 8);
          return f >= it.at ? (
            <div key={i} style={{...font, fontSize: it.size ?? 84, color: theme.navyDark, background: it.yellow ? theme.yellow : '#FFFFFF', padding: '14px 34px', borderRadius: 18, transform: `rotate(${it.rot ?? (i % 2 ? 3 : -3)}deg) scale(${s})`, boxShadow: '10px 12px 0 rgba(0,0,0,.45)', textAlign: 'center', lineHeight: 1.05}}>{it.text}</div>
          ) : null;
        })}
      </AbsoluteFill>
    </>
  );
};

// 3) Card de pergunta (etiqueta pequena + pergunta grande + selo "?")
export const HookCard: React.FC<{label: string; q: string; qAt: number; emph: string[]}> = ({label, q, qAt, emph}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const a = popIn(f, 0, fps, 12);
  const b = popIn(f, qAt, fps, 9);
  return (
    <>
      <Dim v={0.3} />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', paddingBottom: 280}}>
        <div style={{position: 'relative', width: 960, background: theme.navyDark, border: `8px solid ${theme.yellow}`, borderRadius: 40, padding: '56px 50px 60px', textAlign: 'center', transform: `scale(${a})`, boxShadow: '0 30px 80px rgba(0,0,0,.6)'}}>
          <div style={{position: 'absolute', top: -70, right: -30, width: 140, height: 140, borderRadius: 99, background: theme.yellow, ...font, fontSize: 110, color: theme.navyDark, lineHeight: '140px', transform: `rotate(${12 + Math.sin(f / 6) * 6}deg)`}}>?</div>
          <div style={{...font, fontWeight: 800, fontSize: 46, color: theme.cream, letterSpacing: 1, whiteSpace: label.length > 30 ? 'normal' : 'nowrap', lineHeight: 1.2}}>{label}</div>
          {f >= qAt && (
            <div style={{marginTop: 26, transform: `scale(${b})`}}>
              {q.split('|').map((l, i) => <div key={i} style={{...font, fontSize: 80, lineHeight: 1.1, whiteSpace: 'nowrap'}}>{l.split(' ').map((w, k) => <span key={k} style={{color: emph.includes(w) ? theme.yellow : theme.white, margin: '0 10px'}}>{w}</span>)}</div>)}
            </div>
          )}
        </div>
      </AbsoluteFill>
    </>
  );
};

// 4) Transformação: PALAVRA ↓ VALOR
export const HookTroca: React.FC<{de: string; para: string; arrowAt: number; paraAt: number}> = ({de, para, arrowAt, paraAt}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const a = popIn(f, 0, fps, 9);
  const arr = interpolate(f, [arrowAt, arrowAt + 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const p = popIn(f, paraAt, fps, 8);
  return (
    <>
      <Dim v={0.35} />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', paddingBottom: 300}}>
        <div style={{...big(150, theme.white, 16), transform: `scale(${a})`}}>{de}</div>
        <svg width="120" height={150 * arr + 1} viewBox="0 0 120 150" preserveAspectRatio="none" style={{margin: '10px 0', overflow: 'visible'}}>
          {arr > 0 && <path d="M60 0 V115 M20 85 L60 135 L100 85" stroke={theme.yellow} strokeWidth="20" fill="none" strokeLinecap="round" strokeLinejoin="round" />}
        </svg>
        {f >= paraAt && <div style={{...font, fontSize: 170, color: theme.navyDark, background: theme.yellow, borderRadius: 30, padding: '6px 40px', transform: `scale(${p}) rotate(-3deg)`, boxShadow: '0 16px 0 rgba(0,0,0,.4), 0 0 80px rgba(242,193,78,.6)'}}>{para}</div>}
      </AbsoluteFill>
    </>
  );
};

// 5) Folha de calendário
export const HookCalendario: React.FC<{mes: string; dia: string; label: string; labelAt: number}> = ({mes, dia, label, labelAt}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const a = popIn(f, 0, fps, 10);
  const l = popIn(f, labelAt, fps, 8);
  return (
    <>
      <Dim v={0.3} />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', paddingBottom: 320}}>
        <div style={{width: 520, borderRadius: 36, overflow: 'hidden', background: '#FFFFFF', boxShadow: '0 30px 80px rgba(0,0,0,.6)', transform: `scale(${a}) rotate(-4deg)`, textAlign: 'center'}}>
          <div style={{background: '#B3261E', ...font, fontSize: 64, color: '#FFFFFF', padding: '18px 0', letterSpacing: 6}}>{mes}</div>
          <div style={{...font, fontSize: 300, color: theme.navyDark, lineHeight: 1.05, padding: '6px 0 20px'}}>{dia}</div>
        </div>
        {f >= labelAt && <div style={{marginTop: -30, ...font, fontSize: 96, color: theme.navyDark, background: theme.yellow, padding: '10px 40px', borderRadius: 22, transform: `scale(${l}) rotate(3deg)`, boxShadow: '0 12px 0 rgba(0,0,0,.4)'}}>{label}</div>}
      </AbsoluteFill>
    </>
  );
};

// 6) Marca-texto: texto alinhado à esquerda, uma palavra ganha faixa amarela que corre por trás
export const HookMarca: React.FC<{lines: string[]; mark: string; markAt: number}> = ({lines, mark, markAt}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const a = popIn(f, 0, fps, 12);
  const sweep = interpolate(f, [markAt, markAt + 7], [0, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const words = lines.join(' ').split(' ');
  const baseFs = Math.min(130, ...lines.map((l) => Math.floor(900 / (l.replace(mark, '').length * 0.7 + 0.01))));
  const markFs = Math.min(170, Math.floor(880 / (mark.length * 0.74)));
  return (
    <>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 30%, rgba(0,0,0,.65) 75%)'}} />
      <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'flex-start', padding: '0 70px 700px', transform: `translateX(${(1 - a) * -80}px)`, opacity: a}}>
        {lines.map((l, i) => (
          <div key={i} style={{marginTop: 6}}>
            {l.split(' ').map((w, k) => w === mark ? (
              <span key={k} style={{position: 'relative', display: 'inline-block', margin: '0 18px 0 0'}}>
                <span style={{position: 'absolute', left: -14, top: 18, bottom: 6, width: `calc(${sweep}% + ${sweep > 0 ? 28 : 0}px)`, background: theme.yellow, transform: 'skewX(-8deg)', borderRadius: 8}} />
                <span style={{position: 'relative', ...font, fontSize: markFs, lineHeight: 1.05, color: sweep > 50 ? theme.navyDark : theme.white}}>{w}</span>
              </span>
            ) : <span key={k} style={{display: 'inline-block', margin: '0 26px 0 0', ...font, fontSize: baseFs, lineHeight: 1.05, color: theme.white, textShadow: '0 10px 30px rgba(0,0,0,.7)'}}>{w}</span>)}
          </div>
        ))}
      </AbsoluteFill>
    </>
  );
};
