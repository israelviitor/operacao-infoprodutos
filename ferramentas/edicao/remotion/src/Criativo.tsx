import {AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig, interpolate} from 'remotion';
import {Take, Look} from './Take';
import {Captions, Word} from './Captions';
import {HookTitle, Checklist, BrandReveal, Selo, Counter, Badges, Stars, PriceTag, BigText, Versus, OpCard, CTA, Continhas, CodeWord, BarModel, HookKinetic, Etiqueta, WhatsCard, Conta, HookPunch, HookSticker, HookCard, HookTroca, HookCalendario, HookMarca} from './Graphics';
import {loadFonts} from './Fonts';
import {Phone, Notif, NomeTag, CTAFoto, ChatMsg, HookBalao} from './Chat';
import {setLocale} from './i18n';
import {theme, THEME_DEFAULT} from './theme';

loadFonts();
export type Scene = {from: number; to: number; src: string; zoomIn?: boolean; startFrom?: number; focusY?: number};
// tempos de overlay em segundos (absolutos); "at" internos também em segundos absolutos
export type Overlay =
  | {t: 'hook'; from: number; to: number; lines: string[]; highlight: string; highlightAt?: number; panel?: boolean}
  | {t: 'selo'; from: number; to: number; text: string}
  | {t: 'check'; from: number; to: number; mark: '✓' | '✕'; items: {text: string; at: number}[]; size?: number}
  | {t: 'brand'; from: number; to: number}
  | {t: 'counter'; from: number; to: number; value: number; label: string}
  | {t: 'badges'; from: number; to: number; items: {text: string; at: number}[]; title?: string}
  | {t: 'stars'; from: number; to: number}
  | {t: 'price'; from: number; to: number; price: string; at: number; label?: string}
  | {t: 'big'; from: number; to: number; text: string; sub?: string}
  | {t: 'versus'; from: number; to: number; a: string; b: string; atB: number}
  | {t: 'op'; from: number; to: number; chuteAt: number; certoAt: number}
  | {t: 'cta'; from: number; to: number; phrase: string; price?: string; priceAt?: number}
  | {t: 'continhas'; from: number; to: number; marks: {at: number; kind: 'x' | 'risco'; row: number}[]}
  | {t: 'code'; from: number; to: number; word: string; wrong: {idx: number; letter: string; fixAt: number}; at: number[]}
  | {t: 'hbalao'; from: number; to: number; who: string; text: string; hora: string}
  | {t: 'phone'; from: number; to: number; name: string; msgs: ChatMsg[]; typing?: [number, number][]; status?: string; top?: number; scale?: number}
  | {t: 'notif'; from: number; to: number; hora: string; data: string; app: string; title: string; text: string; at: number}
  | {t: 'nome'; from: number; to: number; name: string; sub?: string; foto?: string; top?: number}
  | {t: 'ctafoto'; from: number; to: number; foto: string; name: string; phrase: string; button: string}
  | {t: 'hpunch'; from: number; to: number; lines: string[]; at: number[]; emph: string[]; dim?: number}
  | {t: 'hsticker'; from: number; to: number; items: {text: string; at: number; yellow?: boolean; size?: number; rot?: number}[]; dim?: number}
  | {t: 'hcard'; from: number; to: number; label: string; q: string; qAt: number; emph: string[]}
  | {t: 'htroca'; from: number; to: number; de: string; para: string; arrowAt: number; paraAt: number}
  | {t: 'hcal'; from: number; to: number; mes: string; dia: string; label: string; labelAt: number}
  | {t: 'hmarca'; from: number; to: number; lines: string[]; mark: string; markAt: number}
  | {t: 'hookk'; from: number; to: number; lines: string[]; times: number[]; emph: string[]; hl: string[]; hlTimes: number[]; dim?: number}
  | {t: 'etiqueta'; from: number; to: number; title: string; lines: string[]}
  | {t: 'whats'; from: number; to: number; header: string; msgs: {me?: boolean; text: string; at: number}[]}
  | {t: 'conta'; from: number; to: number; rows: {text: string; at: number; big?: boolean}[]; tag?: string}
  | {t: 'bar'; from: number; to: number; total: string; parts: {label: string; w: number; color?: string; at: number; q?: boolean}[]; answer?: {text: string; at: number}; title?: string};
export type Config = {
  audio: string; words: Word[]; music: string; musicVol: number; dur: number;
  scenes: Scene[]; overlays: Overlay[]; hide: [number, number][]; keys: string[];
  sfx: {at: number; name: 'impact' | 'pop' | 'boom' | 'ding' | 'tick' | 'whoosh' | 'sinos' | 'riser' | 'brilho' | 'carrilhao'; vol?: number}[];
  lang?: 'pt' | 'en' | 'ptpt'; brandImg?: string; brandName?: [string, string]; brandTags?: string[]; theme?: Partial<typeof THEME_DEFAULT>;
};
const DEF_VOL = {impact: 0.45, pop: 0.3, boom: 0.4, ding: 0.35, tick: 0.2, whoosh: 0.35, sinos: 0.3, riser: 0.3, brilho: 0.3, carrilhao: 0.3};

export const Criativo: React.FC<{cfg: Config}> = ({cfg}) => {
  setLocale(cfg.lang ?? 'pt', cfg.brandImg, cfg.brandName, cfg.brandTags);
  Object.assign(theme, THEME_DEFAULT, cfg.theme ?? {});
  const {fps, durationInFrames} = useVideoConfig();
  const F = (s: number) => Math.round(s * fps);
  const rel = (o: {from: number}, at: number) => F(at) - F(o.from);
  const render = (o: Overlay) => {
    switch (o.t) {
      case 'hook': return <HookTitle lines={o.lines} highlight={o.highlight} highlightFrom={o.highlightAt ? rel(o, o.highlightAt) : 8} panel={o.panel} />;
      case 'selo': return <Selo text={o.text} />;
      case 'check': return <Checklist mark={o.mark} size={o.size} items={o.items.map((i) => ({text: i.text, at: rel(o, i.at)}))} />;
      case 'brand': return <BrandReveal dur={F(o.to) - F(o.from)} />;
      case 'counter': return <Counter to={o.value} label={o.label} />;
      case 'badges': return <Badges title={o.title} items={o.items.map((i) => ({text: i.text, at: rel(o, i.at)}))} />;
      case 'stars': return <Stars />;
      case 'price': return <PriceTag price={o.price} at={rel(o, o.at)} label={o.label} />;
      case 'big': return <BigText text={o.text} sub={o.sub} />;
      case 'versus': return <Versus a={o.a} b={o.b} atB={rel(o, o.atB)} />;
      case 'op': return <OpCard chuteAt={rel(o, o.chuteAt)} certoAt={rel(o, o.certoAt)} />;
      case 'cta': return <CTA phrase={o.phrase} price={o.price} priceAt={o.priceAt === undefined ? 0 : rel(o, o.priceAt)} />;
      case 'continhas': return <Continhas marks={o.marks.map((m) => ({...m, at: rel(o, m.at)}))} />;
      case 'hbalao': return <HookBalao from={o.who} text={o.text} hora={o.hora} />;
      case 'phone': return <Phone name={o.name} status={o.status} top={o.top} scale={o.scale} typing={(o.typing ?? []).map(([a, b]) => [rel(o, a), rel(o, b)] as [number, number])} msgs={o.msgs.map((m) => ({...m, at: rel(o, m.at), del: m.del === undefined ? undefined : rel(o, m.del), typed: m.typed === undefined ? undefined : rel(o, m.typed), until: m.until === undefined ? undefined : rel(o, m.until)}))} />;
      case 'notif': return <Notif hora={o.hora} data={o.data} app={o.app} title={o.title} text={o.text} at={rel(o, o.at)} />;
      case 'nome': return <NomeTag name={o.name} sub={o.sub} foto={o.foto} top={o.top} />;
      case 'ctafoto': return <CTAFoto foto={o.foto} name={o.name} phrase={o.phrase} button={o.button} />;
      case 'hpunch': return <HookPunch lines={o.lines} emph={o.emph} dim={o.dim} at={o.at.map((x) => rel(o, x))} />;
      case 'hsticker': return <HookSticker dim={o.dim} items={o.items.map((x) => ({...x, at: rel(o, x.at)}))} />;
      case 'hcard': return <HookCard label={o.label} q={o.q} emph={o.emph} qAt={rel(o, o.qAt)} />;
      case 'htroca': return <HookTroca de={o.de} para={o.para} arrowAt={rel(o, o.arrowAt)} paraAt={rel(o, o.paraAt)} />;
      case 'hcal': return <HookCalendario mes={o.mes} dia={o.dia} label={o.label} labelAt={rel(o, o.labelAt)} />;
      case 'hmarca': return <HookMarca lines={o.lines} mark={o.mark} markAt={rel(o, o.markAt)} />;
      case 'hookk': return <HookKinetic lines={o.lines} emph={o.emph} hl={o.hl} times={o.times.map((x) => x - o.from)} hlTimes={o.hlTimes.map((x) => x - o.from)} dimMax={o.dim} />;
      case 'etiqueta': return <Etiqueta title={o.title} lines={o.lines} />;
      case 'whats': return <WhatsCard header={o.header} msgs={o.msgs.map((m) => ({...m, at: rel(o, m.at)}))} />;
      case 'conta': return <Conta tag={o.tag} rows={o.rows.map((r) => ({...r, at: rel(o, r.at)}))} />;
      case 'bar': return <BarModel total={o.total} title={o.title} parts={o.parts.map((p) => ({...p, at: rel(o, p.at)}))} answer={o.answer ? {...o.answer, at: rel(o, o.answer.at)} : undefined} />;
      case 'code': return <CodeWord word={o.word} wrong={{...o.wrong, fixAt: rel(o, o.wrong.fixAt)}} at={o.at.map((a) => rel(o, a))} />;
    }
  };
  // tick do contador (a cada 3 quadros durante 24 quadros) e ding no fim
  const counterSfx = cfg.overlays.filter((o) => o.t === 'counter').flatMap((o) => [...Array(8)].map((_, i) => ({at: o.from + (i * 3) / fps, name: 'tick' as const})).concat([{at: o.from + 24 / fps, name: 'ding' as any}]));
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {cfg.scenes.map((s, i) => (
        <Sequence key={i} from={F(s.from)} durationInFrames={F(s.to) - F(s.from)}>
          <Take src={s.src} kind={/marta-/.test(s.src) ? 'foto' : /\.(png|jpe?g)$/i.test(s.src) ? 'folha' : 'video'} dur={F(s.to) - F(s.from)} zoomIn={s.zoomIn ?? i % 2 === 0} startFrom={s.startFrom} focusY={s.focusY} />
        </Sequence>
      ))}
      <Look />
      {cfg.overlays.map((o, i) => (
        <Sequence key={i} from={F(o.from)} durationInFrames={F(o.to) - F(o.from)}>{render(o)}</Sequence>
      ))}
      <Captions lang={cfg.lang ?? 'pt'} words={cfg.words} keywords={cfg.keys} hide={[...cfg.hide, ...cfg.overlays.filter((o) => !['selo', 'continhas', 'code', 'bar', 'etiqueta', 'whats', 'phone', 'nome', 'notif'].includes(o.t)).map((o) => [o.from, o.to] as [number, number])]} />
      <Audio src={staticFile(cfg.audio)} />
      <Audio src={staticFile(cfg.music)} volume={(f) => cfg.musicVol * interpolate(f, [0, 10, durationInFrames - 45, durationInFrames], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
      {[...cfg.sfx, ...counterSfx].map((s, i) => (
        <Sequence key={'s' + i} from={F(s.at)}><Audio src={staticFile(`sfx/${s.name}.wav`)} volume={s.vol ?? DEF_VOL[s.name]} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};
