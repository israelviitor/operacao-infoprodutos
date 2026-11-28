// Natal Lucrativo (ceia-de-natal-encomenda) — 7 criativos em vídeo. Áudio do Drive "Áudio C0N - Natal Lucrativo" → NL0N.
import {Config} from './Criativo';
import nl01 from './data/nl01.json';
import nl02 from './data/nl02.json';
import nl03 from './data/nl03.json';
import nl04 from './data/nl04.json';
import nl05 from './data/nl05.json';
import nl06 from './data/nl06.json';
import nl07 from './data/nl07.json';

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

// NL02 — Uma ideia de renda extra (conta: 10 × R$ 300, decisão do dono 28/11)
export const NL02: Config = {
  ...base, audio: 'audio/nl02.mp3', words: nl02 as any, music: 'audio/691.mp3', musicVol: 0.033, dur: 40.5,
  keys: ['NATAL', 'PALAVRAS', 'CERTAS', 'CEIA', 'WHATSAPP', 'KIT', 'CLIENTES', 'COZINHAR', 'FATURAMENTO', 'ZERO', 'MIL'],
  scenes: [
    S(0, 2.88, T('m42137')), S(2.88, 5.98, T('cv_namesa'), {zoomIn: false}), S(5.98, 8.12, T('m42141')), S(8.12, 10.24, T('m42145'), {zoomIn: false}),
    S(10.24, 12.84, T('cv_custos')), S(12.84, 14.12, T('cv_pratos'), {zoomIn: false}), S(14.12, 16.08, KITS, {focusY: 30}), S(16.08, 17.54, T('m43270')),
    S(17.54, 21.7, T('m42144'), {zoomIn: false}), S(21.7, 26.18, T('m42151')), S(26.18, 28.16, T('cv_prepara'), {zoomIn: false}), S(28.16, 30.16, FQTD, {focusY: 35}),
    S(31.52, 33.84, KITS, {focusY: 60, zoomIn: false}), S(33.84, 36.7, FPRECO, {focusY: 30}),
  ],
  overlays: [
    {t: 'hookk', from: 0, to: 5.98, lines: ['VAI ACABAR', 'O ANO SEM UM', 'REAL NO BOLSO?'], times: wt(nl02 as any, 0, 9), emph: ['REAL', 'BOLSO'], hl: ['TEM FAMÍLIA IMPLORANDO', 'PARA TE PAGAR', 'PARA COZINHAR!'], hlTimes: wt(nl02 as any, 9, 8), dim: 0.3},
    {t: 'whats', from: 16.08, to: 17.54, header: 'Encomendas de Natal', msgs: [{me: true, text: 'Ceia de Natal para 6 pessoas. Encomendas abertas!', at: 16.2}]},
    {t: 'conta', from: 19.64, to: 26.18, tag: 'EXEMPLO', rows: [{text: '1 KIT · R$ 300', at: 20.62}, {text: '× 10 CLIENTES', at: 22.0}, {text: 'R$ 3.000', at: 24.08, big: true}]},
    {t: 'brand', from: 30.16, to: 31.52},
    {t: 'cta', from: 36.7, to: 40.5, phrase: 'CONHEÇA COMO DOBRAR SEU SALÁRIO EM DEZEMBRO'},
  ],
  sfx: [{at: 0, name: 'whoosh'}, {at: 2.88, name: 'pop'}, {at: 16.2, name: 'pop'}, {at: 20.62, name: 'pop'}, {at: 22.0, name: 'pop'}, {at: 24.08, name: 'ding'}, {at: 30.16, name: 'boom'}, {at: 37.06, name: 'ding'}],
};

// NL03 — A ceia da família
export const NL03: Config = {
  ...base, audio: 'audio/nl03.mp3', words: nl03 as any, music: 'audio/510.mp3', musicVol: 0.035, dur: 38.6,
  keys: ['PRATO', 'PORÇÃO', 'COMIDA', 'PERNIL', 'KIT', 'PESSOAS', 'FATURAR', 'ALTO', 'CEIA', 'FAMÍLIA', 'DINHEIRO', 'BOLSO'],
  scenes: [
    S(0, 2.74, T('m24240')), S(2.74, 7.96, T('cv_corta'), {zoomIn: false}), S(7.96, 9.8, T('cv_azeite')), S(9.8, 11.66, FQTD, {focusY: 35, zoomIn: false}),
    S(11.66, 14.22, T('m42157')), S(14.22, 15.6, T('cv_assado'), {zoomIn: false}), S(15.6, 17.48, KITS, {focusY: 30}), S(18.66, 22.86, T('m42140'), {zoomIn: false}),
    S(22.86, 26.18, FPRECO, {focusY: 30}), S(26.18, 29.9, T('m23046'), {zoomIn: false}), S(29.9, 33.24, T('cv_papel')),
  ],
  overlays: [
    {t: 'hookk', from: 0, to: 7.96, lines: ['JÁ VAI FAZER', 'AQUELE PERNIL', 'PARA A CEIA', 'DA FAMÍLIA?'], times: wt(nl03 as any, 0, 10), emph: ['PERNIL', 'FAMÍLIA'], hl: ['VOCÊ PODE OFERECER', 'ESSE MESMO PRATO', 'POR ENCOMENDA E', 'GANHAR 3 MIL NO NATAL'], hlTimes: wt(nl03 as any, 10, 14), dim: 0.3},
    {t: 'brand', from: 17.48, to: 18.66},
    {t: 'badges', from: 19.9, to: 22.86, title: 'PESSOAS', items: [{text: '4', at: 20.34}, {text: '10', at: 20.94}, {text: '20', at: 21.7}]},
    {t: 'etiqueta', from: 29.9, to: 33.24, title: 'PEDIDO DE NATAL', lines: ['Pernil + acompanhamentos', 'Retirada: 24/12']},
    {t: 'cta', from: 33.24, to: 38.6, phrase: 'VEJA COMO TRANSFORMAR SEU PRATO EM LUCRO'},
  ],
  sfx: [{at: 0, name: 'sinos'}, {at: 2.74, name: 'pop'}, {at: 17.48, name: 'boom'}, {at: 20.34, name: 'pop'}, {at: 20.94, name: 'pop'}, {at: 21.7, name: 'pop'}, {at: 29.9, name: 'pop'}, {at: 33.68, name: 'ding'}],
};

// NL04 — Do cardápio ao primeiro pedido
export const NL04: Config = {
  ...base, audio: 'audio/nl04.mp3', words: nl04 as any, music: 'audio/916.mp3', musicVol: 0.07, dur: 38.1,
  keys: ['PASSO', 'KITS', 'FICHAS', 'PREÇO', 'COMBO', 'PEDIDOS', 'WHATSAPP', 'SIMPLES', 'CARDÁPIO', 'VENDA', 'COZINHA', 'GUIA'],
  scenes: [
    S(0, 5.46, T('cv_prep')), S(5.46, 7.86, KITS, {focusY: 30, zoomIn: false}), S(7.86, 10.56, T('cv_recheio')), S(10.56, 13.02, T('cv_mistura'), {zoomIn: false}),
    S(14.26, 17.12, KITS, {focusY: 60}), S(17.12, 19.32, FQTD, {focusY: 35, zoomIn: false}), S(19.32, 21.98, FPRECO, {focusY: 30}), S(21.98, 27.46, T('m4915'), {zoomIn: false}),
    S(27.46, 31.12, T('m42141'), {startFrom: 60}), S(31.12, 34.6, T('m50015'), {zoomIn: false}),
  ],
  overlays: [
    {t: 'hookk', from: 0, to: 5.46, lines: ['QUER VENDER', 'CEIA DE NATAL,'], times: wt(nl04 as any, 0, 5), emph: ['VENDER', 'CEIA', 'NATAL'], hl: ['MAS AINDA NEM ABRIU', 'AS ENCOMENDAS PORQUE', 'NÃO SABE O QUE OFERECER?'], hlTimes: wt(nl04 as any, 5, 12), dim: 0.3},
    {t: 'brand', from: 13.02, to: 14.26},
    {t: 'whats', from: 21.98, to: 27.46, header: 'Cardápio de Natal', msgs: [{me: true, text: 'CEIA PARA 6 A 8 PESSOAS', at: 22.46}, {me: true, text: 'Pernil assado · Arroz à grega', at: 22.9}, {me: true, text: 'Farofa de banana · Rabanada', at: 23.4}, {me: true, text: 'Vagas: 10 pedidos', at: 24.26}, {text: 'Quero reservar o meu!', at: 26.0}]},
    {t: 'selo', from: 32.62, to: 34.6, text: 'CARDÁPIO À VENDA'},
    {t: 'cta', from: 34.6, to: 38.1, phrase: 'VEJA COMO USAR A COZINHA AO SEU FAVOR'},
  ],
  sfx: [{at: 0, name: 'riser'}, {at: 1.66, name: 'pop'}, {at: 13.02, name: 'boom'}, {at: 22.46, name: 'pop'}, {at: 22.9, name: 'pop'}, {at: 23.4, name: 'pop'}, {at: 24.26, name: 'pop'}, {at: 26.0, name: 'ding'}, {at: 34.94, name: 'ding'}],
};

// NL05 — Quanto sobra da venda (áudio não narra custos: direção de custos ignorada, decisão do dono 28/11)
export const NL05: Config = {
  ...base, audio: 'audio/nl05.mp3', words: nl05 as any, music: 'audio/981.mp3', musicVol: 0.073, dur: 40.4,
  keys: ['COZINHA', 'DOM', 'OPORTUNIDADE', 'PERFEITA', 'GUIA', 'CEIA', 'RECEITA', 'VENDA', 'ELOGIOS', 'DINHEIRO', 'BOLSO', 'AMA'],
  scenes: [
    S(0, 2.32, T('m42160')), S(2.32, 6.56, T('m42143'), {zoomIn: false}), S(6.56, 9.64, T('m42138')), S(9.64, 12.2, T('m42147'), {zoomIn: false}),
    S(12.2, 15.26, T('m50052')), S(15.26, 19.08, T('m50015'), {zoomIn: false, startFrom: 120}), S(20.5, 23.6, KITS, {focusY: 30}), S(23.6, 27.94, T('cv_corta'), {zoomIn: false, startFrom: 60}),
    S(27.94, 29.5, FQTD, {focusY: 35}), S(29.5, 31.5, FPRECO, {focusY: 30, zoomIn: false}), S(31.5, 33.36, T('m31297')), S(33.36, 36.22, T('cv_custos'), {zoomIn: false, startFrom: 90}),
  ],
  overlays: [
    {t: 'hookk', from: 0, to: 6.56, lines: ['SE TODO MUNDO', 'ELOGIA A SUA', 'COMIDA,'], times: wt(nl05 as any, 0, 7), emph: ['ELOGIA', 'COMIDA'], hl: ['O QUE VOCÊ ESTÁ ESPERANDO', 'PARA TRANSFORMAR ELOGIOS', 'EM 3 MIL REAIS?'], hlTimes: wt(nl05 as any, 7, 12), dim: 0.3},
    {t: 'brand', from: 19.08, to: 20.5},
    {t: 'big', from: 25.42, to: 27.94, text: 'ATÉ R$ 3 MIL', sub: 'EM UM ÚNICO DIA'},
    {t: 'cta', from: 36.22, to: 40.4, phrase: 'DESCUBRA COMO APROVEITAR SEU TALENTO NESTE NATAL'},
  ],
  sfx: [{at: 0, name: 'brilho'}, {at: 2.32, name: 'pop'}, {at: 19.08, name: 'boom'}, {at: 25.42, name: 'impact', vol: 0.3}, {at: 36.58, name: 'ding'}],
};

// NL06 — A ceia e o almoço do dia 25
export const NL06: Config = {
  ...base, audio: 'audio/nl06.mp3', words: nl06 as any, music: 'audio/579.mp3', musicVol: 0.066, dur: 45.8,
  keys: ['FAMÍLIA', 'ALMOÇO', 'PRESENTES', 'FOGÃO', 'PRONTO', 'CARDÁPIO', 'COMPLETO', 'REFEIÇÃO', 'RENDA', 'EXTRA', 'NATAL', '25'],
  scenes: [
    S(0, 4.32, T('m4725')), S(4.32, 7.74, T('m42152'), {zoomIn: false}), S(7.74, 10.64, T('cv_almoco')), S(10.64, 13.16, T('m36091'), {zoomIn: false}),
    S(13.16, 15.26, T('m42138'), {startFrom: 150}), S(15.26, 16.58, T('cv_presentes'), {zoomIn: false}), S(16.58, 19.44, T('m42144'), {startFrom: 150}), S(19.44, 21.7, T('cv_forno'), {zoomIn: false}),
    S(21.7, 24.2, T('cv_namesa'), {startFrom: 120}), S(24.2, 28.9, T('m4915'), {zoomIn: false, startFrom: 150}), S(28.9, 32.28, T('m31297'), {startFrom: 60}), S(32.28, 35.68, T('m42151'), {zoomIn: false, startFrom: 150}),
    S(36.82, 39.28, KITS, {focusY: 30}), S(39.28, 41.92, FPRECO, {focusY: 30, zoomIn: false}),
  ],
  overlays: [
    {t: 'hookk', from: 0, to: 7.74, lines: ['TEM FAMÍLIA QUE', 'SÓ REÚNE TODO', 'MUNDO NO ALMOÇO', 'DO DIA 25.'], times: wt(nl06 as any, 0, 12), emph: ['ALMOÇO', '25'], hl: ['JÁ PENSOU EM VENDER', 'O ALMOÇO DE NATAL', 'PARA ESSAS FAMÍLIAS?'], hlTimes: wt(nl06 as any, 12, 11), dim: 0.3},
    {t: 'whats', from: 24.2, to: 28.9, header: 'Almoço de Natal · Dia 25', msgs: [{me: true, text: 'CARDÁPIO COMPLETO', at: 24.54}, {me: true, text: 'Pernil · Arroz à grega · Farofa · Pavê', at: 25.0}, {me: true, text: 'Almoço de Natal para o dia 25', at: 26.62}]},
    {t: 'brand', from: 35.68, to: 36.82},
    {t: 'cta', from: 41.92, to: 45.8, phrase: 'VEJA COMO OFERECER ESSE ALMOÇO DE NATAL'},
  ],
  sfx: [{at: 0, name: 'carrilhao'}, {at: 4.32, name: 'pop'}, {at: 24.54, name: 'pop'}, {at: 25.0, name: 'pop'}, {at: 26.62, name: 'pop'}, {at: 35.68, name: 'boom'}, {at: 42.26, name: 'ding'}],
};

// NL07 — Da sobremesa à ceia inteira
export const NL07: Config = {
  ...base, audio: 'audio/nl07.mp3', words: nl07 as any, music: 'audio/866.mp3', musicVol: 0.04, dur: 32.8,
  keys: ['PAVÊ', 'COMBO', 'CEIA', 'COMPLETA', 'PESSOAS', 'PEDIDO', 'MESA', 'RECEITAS', 'KITS', 'CARDÁPIO', 'MIL'],
  scenes: [
    S(0, 2.2, T('m41120')), S(2.2, 7.08, T('cv_prep'), {zoomIn: false, startFrom: 150}), S(7.08, 8.76, T('m43270'), {startFrom: 90}), S(8.76, 11.5, T('m23046'), {zoomIn: false, startFrom: 90}),
    S(11.5, 16.1, KITS, {focusY: 35}), S(16.1, 20.1, T('m42140'), {zoomIn: false, startFrom: 150}), S(21.28, 23.0, T('m50052'), {startFrom: 150}), S(23.0, 25.5, KITS, {focusY: 65, zoomIn: false}),
    S(25.5, 28.84, T('m42147'), {startFrom: 50}),
  ],
  overlays: [
    {t: 'hookk', from: 0, to: 7.08, lines: ['JÁ PEDEM', 'SEU PAVÊ', 'NO NATAL?'], times: wt(nl07 as any, 0, 6), emph: ['PAVÊ'], hl: ['VOU TE MOSTRAR COMO', 'A MESMA CLIENTE PODE', 'LEVAR O PAVÊ E', 'A CEIA INTEIRA'], hlTimes: wt(nl07 as any, 6, 15), dim: 0.3},
    {t: 'brand', from: 20.1, to: 21.28},
    {t: 'counter', from: 21.5, to: 23.0, value: 50, label: 'RECEITAS DE NATAL'},
    {t: 'whats', from: 25.5, to: 28.84, header: 'Combo de Natal', msgs: [{me: true, text: 'Ceia completa + pavê', at: 25.6}, {me: true, text: 'Para 6 a 8 pessoas', at: 26.2}, {text: 'Quero o combo!', at: 27.4}]},
    {t: 'cta', from: 28.84, to: 32.8, phrase: 'VEJA COMO AMPLIAR SEU CARDÁPIO DE NATAL'},
  ],
  sfx: [{at: 0, name: 'whoosh'}, {at: 0.3, name: 'brilho', vol: 0.2}, {at: 2.2, name: 'pop'}, {at: 20.1, name: 'boom'}, {at: 25.6, name: 'pop'}, {at: 26.2, name: 'pop'}, {at: 27.4, name: 'ding'}, {at: 29.48, name: 'ding'}],
};
