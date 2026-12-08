// Mensagens Secretas (50-mensagens-pt) — 7 criativos em vídeo, PT-PT. Áudio do Drive "Audio C0N - Mensagens Secretas" → MS0N.
import {Config} from './Criativo';
import ms01 from './data/ms01.json';

const T = (id: string) => `takes/ms_${id}.mp4`;
const P = (n: string) => `ms/marta-${n}.jpg`;
const S = (from: number, to: number, src: string, x: Partial<Config['scenes'][0]> = {}) => ({from, to, src, ...x});
const base = {
  lang: 'ptpt' as const, brandImg: '', brandName: ['MENSAGENS', 'SECRETAS'] as [string, string], brandTags: [] as string[],
  theme: {navy: '#4A1530', navyDark: '#22091A', navyLight: '#7A2A52', yellow: '#FFB3C7'}, hide: [] as [number, number][],
};
const MARTA = 'Marta Leal';
const PROVA = '2.800 mulheres ajudadas';

// MS01 — O ciclo: quanto mais envias, mais ele desaparece (gancho principal)
export const MS01: Config = {
  ...base, audio: 'audio/ms01.mp3', words: ms01 as any, music: 'audio/m493.mp3', musicVol: 0.077, dur: 53.7,
  keys: ['DESAPARECER', 'PÉS', 'SATISFAÇÕES', 'DIFÍCIL', 'LONGE', 'LEVE', 'CAFÉ', 'SEGUNDO', 'TRUQUE', 'MÉTODO', 'SECRETO', 'COPIAR', 'COLAR', 'PORTA', 'ABERTA'],
  scenes: [
    S(0, 3.26, T('m31406')), S(3.26, 6.54, T('cvclose-up-of-iphone-15'), {zoomIn: false}), S(6.54, 10.72, T('m144')), S(10.72, 13.54, P('caderno'), {focusY: 35, zoomIn: false}),
    S(13.54, 20.38, T('m3111')), S(20.38, 28.56, T('m2846'), {zoomIn: false}), S(28.56, 31.2, T('cvgirl-texting-on-her-smartphone-5732')), S(31.2, 34.36, P('telemovel'), {focusY: 30, zoomIn: false}),
    S(34.36, 37.28, T('m14669')), S(37.28, 40.7, T('cvwoman-typing-on-her-smartphone-967'), {zoomIn: false}), S(40.7, 43.74, T('cvconnected-on-the-go-smartphone-in-use')), S(43.74, 46.62, T('m18308'), {zoomIn: false}),
    S(46.62, 49.42, T('m3977')),
  ],
  overlays: [
    {t: 'hmarca', from: 0, to: 3.26, lines: ['JÁ', 'EXPERIMENTASTE', 'DESAPARECER?'], mark: 'DESAPARECER?', markAt: 0.92},
    {t: 'nome', from: 10.72, to: 13.54, name: MARTA, sub: PROVA},
    {t: 'phone', from: 13.54, to: 28.56, name: 'Tiago', status: 'online', top: 160, msgs: [
      {me: true, text: 'Porque é que desapareceste?', at: 13.8, del: 17.96, hora: '23:41'},
      {me: true, text: 'Estás aí??', at: 14.7, del: 17.96, hora: '23:52'},
      {me: true, text: 'Passei hoje naquele café e lembrei-me de uma coisa que me disseste… depois conto-te.', typed: 21.4, at: 25.3, hora: '10:12'},
      {text: 'Conta lá agora!', at: 26.6, hora: '10:13'},
    ], typing: [[25.8, 26.6]]},
    {t: 'nome', from: 31.2, to: 34.36, name: MARTA, sub: PROVA},
    {t: 'ctafoto', from: 49.42, to: 53.7, foto: P('sorriso'), name: MARTA, phrase: 'DESCOBRE COMO ELE VOLTA A CORRER PARA TI', button: 'SABER MAIS'},
  ],
  sfx: [{at: 0, name: 'whoosh'}, {at: 13.8, name: 'pop'}, {at: 14.7, name: 'pop'}, {at: 25.3, name: 'pop'}, {at: 26.6, name: 'ding'}, {at: 49.76, name: 'ding'}],
};
