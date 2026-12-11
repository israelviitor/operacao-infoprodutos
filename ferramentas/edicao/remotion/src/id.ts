// Desafios Criativos para Idosos (atividades-criativas-idosos) — criativos em vídeo, PT-BR.
import {Config} from './Criativo';
import id01 from './data/id01.json';
import id02 from './data/id02.json';
import id03 from './data/id03.json';
import id04 from './data/id04.json';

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

const DR = (from: number, to: number) => ({t: 'nome' as const, from, to, name: 'Doutor Marcos', sub: 'terapeuta ocupacional'});

// ID02 — Idoso parado → a folha do dia
export const ID02: Config = {
  ...base, audio: 'audio/id02.mp3', words: id02 as any, music: 'audio/m711.mp3', musicVol: 0.158, dur: 36.3,
  keys: ['TARDE', 'DEITADO', 'TV', 'CANSADO', 'NADA', 'ENTRETENDO', 'PREJUDICANDO', '150', 'DESAFIOS', 'SOFÁ', 'MESA', 'MENTE', 'MEMÓRIA', 'COGNIÇÃO', 'TELAS'],
  scenes: [
    S(0, 4.7, T('cvan-old-man-sitting-on-the-couch-watching-television-358')), S(4.7, 6.9, F('problema_idoso_sofa'), {zoomIn: false}), S(6.9, 9.9, T('cvold-man-holding-a-remote-control-757')), S(9.9, 12.1, T('cvold-man-watching-tv-on-the-couch-9269'), {zoomIn: false}),
    S(12.1, 14.6, T('m33539')), S(14.6, 17.0, T('m33361'), {zoomIn: false}), S(17.0, 20.6, F('tile_letra_grande')), S(20.6, 24.0, F('organizacao_tudo_pronto'), {zoomIn: false}),
    S(24.0, 25.9, F('tile_impressora_casa_ptbr')), S(25.9, 27.6, T('cvold-man-drawing-in-a-notebook-7324'), {zoomIn: false}), S(27.6, 29.9, F('atividade_raciocinio_atencao')), S(29.9, 31.8, T('cvold-man-flipping-the-pages-of-a-notebook-8991'), {zoomIn: false}),
  ],
  overlays: [
    {t: 'hpunch', from: 0, to: 4.7, lines: ['A TARDE INTEIRA', 'DEITADO?'], at: [0, 1.7], emph: ['DEITADO?'], dim: 0.35},
    DR(18.2, 20.6),
    {t: 'counter', from: 20.8, to: 24.0, value: 150, label: 'DESAFIOS CRIATIVOS'},
    {t: 'cta', from: 31.8, to: 36.3, phrase: 'GARANTA UM FUTURO DIGNO E SEM TELAS AOS SEUS PAIS'},
  ],
  sfx: [{at: 0, name: 'impact'}, {at: 1.7, name: 'pop'}, {at: 18.2, name: 'pop'}, {at: 24.0, name: 'whoosh', vol: 0.2}, {at: 32.1, name: 'ding'}],
};

// ID03 — Filha esgotada → Folha Pronta em 1 Minuto (áudio cita o preço: R$ 14,90 na tela)
export const ID03: Config = {
  ...base, audio: 'audio/id03.mp3', words: id03 as any, music: 'audio/m717.mp3', musicVol: 0.182, dur: 39.5,
  keys: ['DESGASTE', 'ENORME', 'SOZINHA', 'DIFICULDADE', 'INVENTAR', 'TARDE', 'BOA', '150', 'ATIVIDADES', 'PRONTAS', '14,90', 'CELULAR', 'IMPRIME', 'LÁPIS', 'ALÍVIO', 'TEMPO', 'MENTE', 'AMA'],
  scenes: [
    S(0, 2.0, T('cva-woman-working-on-her-computer-late-at-night-3699')), S(2.0, 5.1, T('cvwashing-the-dishes-4420'), {zoomIn: false}), S(5.1, 6.7, T('m4513')), S(6.7, 10.1, T('m22226'), {zoomIn: false}),
    S(10.1, 12.1, T('m21304')), S(12.1, 14.3, F('hero_desafios_kit_ptbr'), {zoomIn: false}), S(14.3, 17.0, F('tile_quatro_areas')), S(17.0, 18.9, F('hero_desafios_kit_ptbr'), {zoomIn: false}),
    S(18.9, 20.6, 'takes/ms_cvclose-up-of-iphone-15.mp4'), S(20.6, 22.0, F('tile_impressora_casa_ptbr'), {zoomIn: false}), S(22.0, 22.7, F('atividade_maos_ativas')), S(22.7, 25.8, F('fechamento_mae_e_filha_mesa'), {zoomIn: false}),
    S(25.8, 28.7, F('publico_filha_e_mae')), S(28.7, 31.0, T('m35979'), {zoomIn: false}), S(31.0, 33.6, T('m7117')),
  ],
  overlays: [
    {t: 'hmarca', from: 0, to: 2.0, lines: ['É UM DESGASTE', 'ENORME.'], mark: 'ENORME.', markAt: 0.9},
    {t: 'counter', from: 14.4, to: 17.0, value: 150, label: 'ATIVIDADES PRONTAS'},
    {t: 'price', from: 17.0, to: 18.9, price: 'R$ 14,90', at: 17.6, label: 'POR APENAS'},
    {t: 'selo', from: 18.9, to: 22.7, text: '⏱ PRONTO EM 1 MINUTO'},
    {t: 'cta', from: 33.6, to: 39.5, phrase: 'TIRE UM PESO DAS COSTAS E CUIDE DE QUEM VOCÊ AMA'},
  ],
  sfx: [{at: 0, name: 'riser'}, {at: 17.6, name: 'impact', vol: 0.3}, {at: 18.9, name: 'pop'}, {at: 33.9, name: 'ding'}],
};

// ID04 — Medo da memória → Desafio na Medida Certa (áudio cita o preço: R$ 14,90 na tela)
export const ID04: Config = {
  ...base, audio: 'audio/id04.mp3', words: id04 as any, music: 'audio/m854.mp3', musicVol: 0.086, dur: 41.8,
  keys: ['MEDO', 'PIFAR', 'SABE', 'BOM', 'RUIM', 'NADA', 'ALZHEIMER', 'ACADEMIA', 'MÚSCULOS', 'EXERCÍCIOS', 'DESAFIO', 'CANETA', 'AMA', '14,90', 'MEMÓRIA', 'RACIOCÍNIO', '150'],
  scenes: [
    S(0, 3.7, T('m21448')), S(3.7, 6.0, T('m33401'), {zoomIn: false}), S(6.0, 8.1, T('m21674')), S(8.1, 10.9, T('m15117'), {zoomIn: false}),
    S(10.9, 14.1, T('m5383')), S(14.1, 17.5, T('m52102'), {zoomIn: false}), S(17.5, 20.1, F('atividade_percepcao_orientacao')), S(20.1, 23.7, F('tile_pilha_atividades'), {zoomIn: false}),
    S(23.7, 26.0, F('hero_desafios_kit_ptbr')), S(26.0, 28.4, F('tile_tres_niveis'), {zoomIn: false}), S(28.4, 30.9, T('cvold-man-drawing-in-a-notebook-7324'), {startFrom: 120}), S(30.9, 32.6, F('hero_desafios_kit_ptbr'), {zoomIn: false}),
    S(32.6, 35.5, T('m33210')), S(35.5, 37.5, F('atividade_memoria_lembrancas'), {zoomIn: false}),
  ],
  overlays: [
    {t: 'hbalao', from: 0, to: 3.7, who: 'Minha irmã', text: 'Tenho um medo danado do cérebro dele começar a pifar', hora: '22:14'},
    DR(21.3, 23.7),
    {t: 'price', from: 30.9, to: 32.6, price: 'R$ 14,90', at: 31.5, label: 'POR APENAS'},
    {t: 'counter', from: 35.6, to: 37.5, value: 150, label: 'DESAFIOS'},
    {t: 'cta', from: 37.5, to: 41.8, phrase: 'ACESSE AGORA TODAS AS ATIVIDADES'},
  ],
  sfx: [{at: 0, name: 'pop'}, {at: 26.0, name: 'pop'}, {at: 31.5, name: 'impact', vol: 0.3}, {at: 37.8, name: 'ding'}],
};
