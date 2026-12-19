// Desafios Criativos para Idosos (atividades-criativas-idosos) — criativos em vídeo, PT-BR.
import {Config} from './Criativo';
import id01 from './data/id01.json';
import id02 from './data/id02.json';
import id03 from './data/id03.json';
import id04 from './data/id04.json';
import id04h2 from './data/id04h2.json';
import id04h3 from './data/id04h3.json';
import id05 from './data/id05.json';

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

// Variações de gancho do ID04: troca só o gancho (áudio + texto de tela + cena de abertura); o resto é o ID04 aprovado, deslocado no tempo.
const CUT4 = 5.8; // fim do gancho original no áudio do ID04 (depois de "ora não sabe.")
const varID04 = (audio: string, hookWords: any[], hookLen: number, scenes0: Config['scenes'], overlays0: Config['overlays'], sfx0: Config['sfx']): Config => {
  const d = hookLen - CUT4;
  const sh = <T extends {from: number; to: number}>(x: T) => ({...x, from: x.from + d, to: x.to + d});
  const body = (id04 as any[]).filter((w) => w.s >= CUT4).map((w) => ({...w, s: w.s + d, e: w.e + d}));
  return {
    ...ID04, audio, words: [...hookWords, ...body] as any, dur: ID04.dur + d, musicVol: 0.082,
    scenes: [...scenes0, ...ID04.scenes.filter((x) => x.from >= 6.0).map(sh)],
    overlays: [...overlays0, ...ID04.overlays.filter((o) => o.from >= 6.0).map((o: any) => {
      const n: any = sh(o); if (typeof n.at === 'number') n.at += d; if (n.items) n.items = n.items.map((i: any) => ({...i, at: i.at + d})); return n;
    })],
    sfx: [...sfx0, ...ID04.sfx.filter((x) => x.at >= 6.0).map((x) => ({...x, at: x.at + d}))],
  };
};

// ID04H2 — "Tenho um medo danado dele não lembrar mais de quem sou eu."
export const ID04H2: Config = varID04('audio/id04h2.mp3', id04h2 as any, 6.42,
  [S(0, 3.9, T('m21448')), S(3.9, 6.62, T('m33401'), {zoomIn: false})],
  [{t: 'hbalao', from: 0, to: 3.9, who: 'Minha irmã', text: 'Tenho um medo danado dele não lembrar mais de quem sou eu', hora: '22:14'}],
  [{at: 0, name: 'pop'}]);

// ID04H3 — "Ontem tive a pior experiência que uma filha poderia ter… 'Quem é você?'"
export const ID04H3: Config = varID04('audio/id04h3.mp3', id04h3 as any, 11.39,
  [S(0, 3.7, T('m25592')), S(3.7, 7.0, T('cvold-man-concentrating-1385'), {zoomIn: false}), S(7.0, 9.0, T('m33307')), S(9.0, 11.59, T('cvold-man-standing-on-his-balcony-2117'), {zoomIn: false})],
  [{t: 'hbalao', from: 0, to: 6.6, who: 'Meu pai', text: 'Quem é você?', hora: '19:40'}],
  [{at: 0, name: 'whoosh'}, {at: 5.52, name: 'impact', vol: 0.3}]);

// ID05 — "Quem é você?" (versão final do dono, 19/12; sem a cena do chefe). Áudio cita "14 e 90" → R$ 14,90 na tela.
export const ID05: Config = {
  ...base, audio: 'audio/id05.mp3', words: id05 as any, music: 'audio/m659.mp3', musicVol: 0.098, dur: 56.8,
  keys: ['PIOR', 'FRASE', 'MÃE', 'VOCÊ?', 'PARALISADA', 'CHOREI', 'ALZHEIMER', 'MÉDICO', 'DESLIGADA', 'SOFÁ', '150', 'DESAFIOS', 'MEMÓRIA', 'MESA', 'DITADO', 'MÚSICA', 'OCUPADA', 'VAZIO', 'NOME', 'AGIR', 'R$ 14,90'],
  scenes: [
    S(0, 3.0, T('cvpensive-woman-in-hallway')), S(3.0, 5.72, T('m15117'), {zoomIn: false}), S(5.72, 8.06, T('m4700')), S(8.06, 12.16, T('cva-woman-driving-a-retro-car-in-the-rain-3391'), {zoomIn: false}),
    S(12.16, 16.6, T('m33771')), S(16.6, 19.84, T('m33681'), {zoomIn: false}), S(19.84, 22.26, T('m33307'), {startFrom: 60}), S(22.26, 26.26, F('tile_letra_grande'), {zoomIn: false}),
    S(26.26, 29.06, F('hero_desafios_kit_ptbr')), S(29.06, 32.0, F('atividade_memoria_lembrancas'), {zoomIn: false}), S(32.0, 35.0, F('pacote_completo_desafios_ptbr')), S(35.0, 37.96, F('fechamento_mae_e_filha_mesa'), {zoomIn: false}),
    S(37.96, 41.7, T('m21304')), S(41.7, 44.3, F('publico_filha_e_mae'), {zoomIn: false}), S(44.3, 48.14, T('m5383')), S(48.14, 50.84, T('m32837'), {zoomIn: false}),
  ],
  overlays: [
    {t: 'hcard', from: 0, to: 6.0, label: 'A PIOR FRASE QUE UMA FILHA PODE OUVIR', q: '"QUEM É|VOCÊ?"', qAt: 5.06, emph: ['VOCÊ?"']},
    {t: 'nome', from: 23.06, to: 26.26, name: 'Dr. Marcos Vieira', sub: 'terapeuta ocupacional'},
    {t: 'counter', from: 26.3, to: 29.06, value: 150, label: 'DESAFIOS CRIATIVOS'},
    {t: 'cta', from: 50.84, to: 56.8, phrase: 'GARANTA 150 DESAFIOS AGORA MESMO', price: 'R$ 14,90', priceAt: 54.3},
  ],
  sfx: [{at: 0, name: 'riser'}, {at: 5.06, name: 'impact', vol: 0.35}, {at: 23.06, name: 'pop'}, {at: 51.1, name: 'ding'}, {at: 54.3, name: 'pop'}],
};
