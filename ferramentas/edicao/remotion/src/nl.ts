// Natal Lucrativo (ceia-de-natal-encomenda) — 7 criativos em vídeo. Áudio do Drive "Áudio C0N - Natal Lucrativo" → NL0N.
import {Config} from './Criativo';
import nl01 from './data/nl01.json';

const T = (id: number | string) => `takes/${id}.mp4`;
const KITS = 'nl/kits-prontos-c.jpg', FQTD = 'nl/ficha-quantidade-c.jpg', FPRECO = 'nl/ficha-preco.jpg', CAL = 'nl/calendario-anti-sufoco.jpg', PLAN = 'nl/planilha-pedidos.jpg';
const S = (from: number, to: number, src: string, x: Partial<Config['scenes'][0]> = {}) => ({from, to, src, ...x});
const wt = (w: any[], i: number, n: number) => w.slice(i, i + n).map((x) => x.s);
const base = {
  lang: 'pt' as const, brandImg: '', brandName: ['NATAL', 'LUCRATIVO'] as [string, string], brandTags: ['50 RECEITAS', 'KITS PRONTOS', 'FICHAS DE PREÇO'],
  theme: {navy: '#1F5B3F', navyDark: '#0E2A1E', navyLight: '#2E7D57', yellow: '#F2C14E'}, hide: [] as [number, number][],
};

// NL01 — A habilidade que você já tem
export const NL01: Config = {
  ...base, audio: 'audio/nl01.mp3', words: nl01 as any, music: 'audio/862.mp3', musicVol: 0.049, dur: 37.6,
  keys: ['COZINHA', 'DEZEMBRO', 'ENCOMENDA', 'CEIA', 'PRONTA', 'PORÇÃO', 'RECEITAS', 'KITS', 'FICHAS', 'COBRAR', 'PRATO', 'COMIDA', 'GANHAR'],
  scenes: [
    S(0, 3.82, T('m24238')), S(3.82, 6.38, T('m24366'), {zoomIn: false}), S(6.38, 8.0, T('m42153')), S(8.0, 9.4, T('m23775'), {zoomIn: false}),
    S(9.4, 10.92, T('cv_etiqueta')), S(10.92, 13.64, T('m42150'), {zoomIn: false}), S(13.64, 15.7, KITS, {focusY: 30}), S(15.7, 17.24, FQTD, {focusY: 30, zoomIn: false}),
    S(17.24, 19.64, T('m51123')), S(20.8, 22.88, T('m42148')), S(22.88, 24.1, KITS, {focusY: 60, zoomIn: false}), S(24.1, 26.04, FQTD, {focusY: 40}),
    S(26.04, 28.62, FPRECO, {focusY: 30, zoomIn: false}), S(28.62, 31.96, T('m24122')),
  ],
  overlays: [
    {t: 'hookk', from: 0, to: 6.38, lines: ['SE VOCÊ', 'COZINHA BEM', 'E QUER GANHAR UM', 'DINHEIRO A MAIS', 'EM DEZEMBRO...'], times: wt(nl01 as any, 0, 13), emph: ['COZINHA', 'BEM', 'DINHEIRO', 'DEZEMBRO'], hl: ['OLHA O QUE DÁ', 'PRA VENDER DA SUA', 'PRÓPRIA COZINHA'], hlTimes: wt(nl01 as any, 13, 10), dim: 0.22},
    {t: 'etiqueta', from: 10.92, to: 13.64, title: 'ENCOMENDA DE NATAL', lines: ['Ceia pronta para 6 pessoas', 'Entrega: 24/12']},
    {t: 'whats', from: 17.24, to: 19.64, header: 'Encomendas de Natal', msgs: [{me: true, text: 'Abri as encomendas de Natal! Pernil, farofa e pavê.', at: 17.62}, {text: 'Quero uma ceia para 6!', at: 18.6}]},
    {t: 'brand', from: 19.64, to: 20.8},
    {t: 'counter', from: 21.2, to: 22.88, value: 50, label: 'RECEITAS DE NATAL'},
    {t: 'cta', from: 31.96, to: 37.6, phrase: 'VEJA COMO TERMINAR O ANO COM 3 MIL A MAIS'},
  ],
  sfx: [{at: 0, name: 'impact'}, {at: 3.82, name: 'pop'}, {at: 10.92, name: 'pop'}, {at: 17.62, name: 'pop'}, {at: 18.6, name: 'pop'}, {at: 19.64, name: 'boom'}, {at: 32.3, name: 'ding'}],
};
