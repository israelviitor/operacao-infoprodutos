// Desafios Criativos para Idosos (atividades-criativas-idosos) — criativos em vídeo, PT-BR.
import {Config} from './Criativo';
import id01 from './data/id01.json';

const T = (id: string) => `takes/id_${id}.mp4`;
const F = (n: string) => `id/id_${n}.jpg`;
const S = (from: number, to: number, src: string, x: Partial<Config['scenes'][0]> = {}) => ({from, to, src, ...x});
const base = {
  lang: 'pt' as const, brandImg: F('hero_desafios_kit_ptbr'), brandName: ['DESAFIOS CRIATIVOS', 'PARA IDOSOS'] as [string, string], brandTags: [] as string[],
  theme: {navy: '#5B2E22', navyDark: '#2E1610', navyLight: '#8A4A35', yellow: '#F2C14E'}, hide: [] as [number, number][],
};

// ID01 — Recusa → Atividade de Antes
export const ID01: Config = {
  ...base, audio: 'audio/id01.mp3', words: id01 as any, music: 'audio/m1028.mp3', musicVol: 0.139, dur: 43.1,
  keys: ['RACIOCÍNIO', 'PRAZER', 'PAI', 'MÃE', 'VIDA', 'CRIANÇA', 'INTERESSE', '150', 'DESAFIOS', 'TEMPO', 'PROVÉRBIO', 'MÚSICA', 'PROFISSÃO', 'INFANTIS', 'FUTUROS'],
  scenes: [
    S(0, 5.6, T('cvold-man-standing-on-his-balcony-2117')), S(5.6, 9.66, T('m33307'), {zoomIn: false}), S(9.66, 12.6, T('m21449')), S(12.6, 15.32, T('cvold-man-concentrating-1385'), {zoomIn: false}),
    S(15.32, 18.66, F('virada_comparacao_adulto_ptbr'), {focusY: 45}), S(18.66, 22.36, F('tile_pilha_atividades'), {zoomIn: false}), S(22.36, 25.82, F('hero_desafios_kit_ptbr')),
    S(25.82, 30.5, F('atividade_memoria_lembrancas'), {zoomIn: false}), S(30.5, 32.26, T('cvold-man-drawing-in-his-notebook-3712')), S(32.26, 34.4, T('cvan-old-man-sitting-outside-while-drawing-in-his-notebook-933'), {zoomIn: false}),
    S(34.4, 36.4, F('tile_quatro_areas')),
  ],
  overlays: [
    {t: 'hsticker', from: 0, to: 5.6, items: [{text: 'TENTAMOS… MAS', at: 0, size: 76}, {text: 'ELE NÃO QUER', at: 2.5, yellow: true, size: 118}], dim: 0.3},
    {t: 'nome', from: 19.9, to: 22.36, name: 'Doutor Marcos', sub: 'terapeuta ocupacional'},
    {t: 'counter', from: 22.5, to: 25.82, value: 150, label: 'DESAFIOS CRIATIVOS'},
    {t: 'cta', from: 36.4, to: 43.1, phrase: 'FAÇA SEUS PAIS VOLTAREM A EXERCITAR O RACIOCÍNIO'},
  ],
  sfx: [{at: 0, name: 'whoosh'}, {at: 2.5, name: 'pop'}, {at: 15.4, name: 'pop'}, {at: 19.9, name: 'pop'}, {at: 36.7, name: 'ding'}],
};
