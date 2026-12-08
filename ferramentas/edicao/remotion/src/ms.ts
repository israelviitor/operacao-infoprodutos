// Mensagens Secretas (50-mensagens-pt) — 7 criativos em vídeo, PT-PT. Áudio do Drive "Audio C0N - Mensagens Secretas" → MS0N.
import {Config} from './Criativo';
import ms01 from './data/ms01.json';
import ms02 from './data/ms02.json';
import ms03 from './data/ms03.json';
import ms04 from './data/ms04.json';
import ms05 from './data/ms05.json';
import ms06 from './data/ms06.json';
import ms07 from './data/ms07.json';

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

const NOME = (from: number, to: number) => ({t: 'nome' as const, from, to, name: MARTA, sub: PROVA});
const CTA = (from: number, to: number, foto: string, phrase: string) => ({t: 'ctafoto' as const, from, to, foto: P(foto), name: MARTA, phrase, button: 'SABER MAIS'});

// MS02 — Ele deixou-te no visto
export const MS02: Config = {
  ...base, audio: 'audio/ms02.mp3', words: ms02 as any, music: 'audio/m599.mp3', musicVol: 0.072, dur: 53.8,
  keys: ['VIU', 'RESPONDEU?', 'EXPLICAÇÃO', 'CALADO', 'SILÊNCIO', 'MÚSICA', 'PERGUNTAR', 'PARVA', 'PSICÓLOGAS', 'NINGUÉM', '50', 'VISTO', 'HORA', 'OLÁ'],
  scenes: [
    S(0, 2.5, T('m21840')), S(2.5, 6.6, P('telemovel'), {focusY: 30, zoomIn: false}), S(6.6, 10.2, T('m1793')), S(10.2, 15.4, T('m3978'), {zoomIn: false}),
    S(15.4, 18.4, T('m4808')), S(18.4, 22.1, T('m236'), {zoomIn: false}), S(22.1, 29.4, T('m20311')), S(29.4, 33.8, P('caderno'), {focusY: 35, zoomIn: false}),
    S(33.8, 37.1, T('cvfocused-writing-session-outdoors')), S(37.1, 40.1, T('m40938'), {zoomIn: false}), S(40.1, 48.2, T('m21749')),
  ],
  overlays: [
    {t: 'hpunch', from: 0, to: 2.5, lines: ['VIU E NÃO', 'RESPONDEU?'], at: [0.35, 1.0], emph: ['VIU', 'RESPONDEU?']},
    NOME(2.5, 6.6),
    {t: 'phone', from: 22.1, to: 29.4, name: 'Tiago', status: 'online', top: 160, msgs: [
      {me: true, text: 'Estás bem?', at: 22.1, hora: 'ontem 22:10'},
      {me: true, text: 'Acabei de ouvir uma música que tem tudo a ver contigo. Não te vou dizer qual é.', typed: 22.6, at: 27.3, hora: '19:05'},
      {text: 'Qual??', at: 28.6, hora: '19:05'},
    ], typing: [[27.8, 28.6]]},
    NOME(29.4, 33.8),
    {t: 'phone', from: 40.1, to: 48.2, name: 'Tiago', status: 'online', top: 160, msgs: [
      {text: 'Bom dia 😊', at: 44.2, hora: '08:02'},
      {text: 'O que estás a fazer?', at: 45.1, hora: '12:40'},
      {text: 'Tenho saudades tuas', at: 46.0, hora: '16:15'},
      {text: 'Jantamos hoje?', at: 46.9, hora: '19:30'},
    ]},
    CTA(48.2, 53.8, 'sorriso', 'ELE NÃO VAI SAIR DA CAMA SEM TE MANDAR UM OLÁ'),
  ],
  sfx: [{at: 0, name: 'impact'}, {at: 27.3, name: 'pop'}, {at: 28.6, name: 'ding'}, {at: 44.2, name: 'pop'}, {at: 45.1, name: 'pop'}, {at: 46.0, name: 'pop'}, {at: 46.9, name: 'pop'}, {at: 48.5, name: 'ding'}],
};

// MS03 — Ele voltou a dar sinal (gancho gravado: variação 1)
export const MS03: Config = {
  ...base, audio: 'audio/ms03.mp3', words: ms03 as any, music: 'audio/m683.mp3', musicVol: 0.076, dur: 51.4,
  keys: ['SEMANAS', 'SILÊNCIO', 'RESPONDES?', 'PRINT', 'TESTAMENTOS', 'SATISFAÇÕES', 'APARECEU', 'IMPLORAR', 'PADRÃO', 'CONTRÁRIO', '50', 'CURIOSO', 'MOEDA'],
  scenes: [
    S(0, 3.9, T('m3978')), S(3.9, 6.3, T('cvtexting-on-the-go'), {zoomIn: false}), S(6.3, 11.4, T('cvchecking-messages-by-the-marina')), S(11.4, 15.8, P('telemovel'), {focusY: 30, zoomIn: false}),
    S(15.8, 19.4, P('selfie'), {focusY: 30}), S(19.4, 22.8, T('m1711'), {zoomIn: false}), S(22.8, 30.5, T('m3438')), S(30.5, 35.4, T('m21750'), {zoomIn: false}),
    S(35.4, 38.5, T('m41744')), S(38.5, 42.4, T('cvurban-life-coffee-and-connectivity'), {zoomIn: false}), S(42.4, 45.0, T('cvwoman-texting-on-her-smartphone-in-her-home-office-2946')),
  ],
  overlays: [
    {t: 'notif', from: 0, to: 3.9, hora: '23:47', data: 'quarta-feira, 9 de dezembro', app: 'WhatsApp', title: 'Tiago', text: 'Olá… tudo bem? 🙂', at: 0.6},
    NOME(11.4, 15.8), NOME(15.8, 19.4),
    {t: 'phone', from: 22.8, to: 30.5, name: 'Tiago', status: 'online', top: 160, msgs: [
      {text: 'Olá… tudo bem? 🙂', at: 22.8, hora: '23:47'},
      {me: true, text: 'Olha quem apareceu.', typed: 25.6, at: 27.3, hora: '09:15'},
      {text: 'Ahah mereço essa 😅 Tive saudades tuas', at: 28.9, hora: '09:16'},
    ], typing: [[27.9, 28.9]]},
    {t: 'counter', from: 40.0, to: 42.4, value: 50, label: 'MENSAGENS PRONTAS'},
    CTA(45.0, 51.4, 'riso', 'FAZ COM QUE ELE TE IMPLORE PARA NÃO DESAPARECERES'),
  ],
  sfx: [{at: 0, name: 'whoosh'}, {at: 0.6, name: 'ding'}, {at: 27.3, name: 'pop'}, {at: 28.9, name: 'ding'}, {at: 45.3, name: 'ding'}],
};

// MS04 — Ele arrefeceu e desapareceu sem acabar (gancho gravado: variação 1)
export const MS04: Config = {
  ...base, audio: 'audio/ms04.mp3', words: ms04 as any, music: 'audio/m672.mp3', musicVol: 0.091, dur: 55.5,
  keys: ['BONS-DIAS?', 'ANTES', 'DIMINUINDO', 'SILÊNCIO', 'SATISFAÇÕES', 'ARREFECE', 'CONTRÁRIO', 'LEVE', 'BOLO', 'RAZÃO', 'CONVERSA', 'FARTA', 'DISPONÍVEL', 'SAUDADE', 'PAIXÃO'],
  scenes: [
    S(0, 3.6, T('m236')), S(3.6, 7.0, P('sorriso'), {focusY: 30, zoomIn: false}), S(7.0, 16.6, T('m17426')), S(16.6, 19.5, T('m21750'), {zoomIn: false}),
    S(19.5, 23.4, T('cvsunny-courtyard-reflections')), S(23.4, 34.1, T('m41859'), {zoomIn: false}), S(34.1, 38.6, T('m1793'), {startFrom: 60}), S(38.6, 41.1, T('m4915'), {zoomIn: false}),
    S(41.1, 45.2, T('cvthe-incoming-waves-of-the-ocean-gently-splash-onto-the-shore-3079')), S(45.2, 49.5, T('m43935'), {zoomIn: false}),
  ],
  overlays: [
    {t: 'phone', from: 0, to: 3.6, name: 'Tiago', status: 'online', top: 160, msgs: [{text: 'Bom dia ☀️', at: 0.4, hora: '07:58'}]},
    NOME(3.6, 7.0),
    {t: 'phone', from: 7.0, to: 16.6, name: 'Tiago', status: 'visto pela última vez às 23:02', top: 160, msgs: [
      {text: 'Bom dia ☀️', at: 7.4, hora: '07:58'},
      {text: 'Já tenho saudades tuas', at: 8.4, hora: '12:30'},
      {text: 'Jantamos hoje?', at: 9.4, hora: '19:10'},
      {me: true, text: 'Sim!! 😍', at: 10.2, hora: '19:11'},
      {text: 'ok', at: 12.6, hora: '23:02'},
      {me: true, text: 'Está tudo bem?', at: 14.6, hora: '21:40'},
    ]},
    {t: 'phone', from: 23.4, to: 34.1, name: 'Tiago', status: 'online', top: 160, msgs: [
      {me: true, text: 'Comi aquele bolo que tu juras que é o melhor do mundo. Tens razão.', typed: 26.9, at: 30.9, hora: '16:20'},
      {text: 'Eu disse-te!! 😄 Onde foste?', at: 32.8, hora: '16:21'},
    ], typing: [[31.6, 32.8]]},
    {t: 'phone', from: 45.2, to: 49.5, name: 'Tiago', status: 'online', top: 160, msgs: [{text: 'Bom dia ☀️', at: 45.8, hora: '07:58'}, {text: 'Sonhei contigo 😊', at: 47.4, hora: '07:59'}]},
    CTA(49.5, 55.5, 'cafe', 'VÊ AS MENSAGENS QUE PREPAREI PARA O TERES DE VOLTA'),
  ],
  sfx: [{at: 0, name: 'brilho'}, {at: 0.4, name: 'ding'}, {at: 12.6, name: 'pop'}, {at: 30.9, name: 'pop'}, {at: 32.8, name: 'ding'}, {at: 45.8, name: 'ding'}, {at: 49.8, name: 'ding'}],
};

// MS05 — Já enviei mensagens a mais, estraguei tudo?
export const MS05: Config = {
  ...base, audio: 'audio/ms05.mp3', words: ms05 as any, music: 'audio/m659.mp3', musicVol: 0.188, dur: 61.6,
  keys: ['ESTRAGASTE', 'TUDO?', 'CONVERSA', 'APAGASTE', 'MESMA?', 'TAMBÉM', 'EX', 'MAL', 'PÁGINA', 'PASSOS', 'AGUENTA', 'CURIOSO', 'PASTELARIA', 'CASADOS', 'FUNCIONA?'],
  scenes: [
    S(0, 3.9, T('m1711'), {startFrom: 60}), S(3.9, 8.4, T('m1168'), {zoomIn: false}), S(8.4, 13.8, T('m3978')), S(13.8, 19.7, P('sofa'), {focusY: 30, zoomIn: false}),
    S(19.7, 25.1, P('caderno'), {focusY: 35}), S(25.1, 28.6, T('m16115'), {zoomIn: false}), S(28.6, 32.4, T('m21748')), S(32.4, 45.8, T('m21749'), {zoomIn: false, startFrom: 60}),
    S(45.8, 48.0, T('cvelectric-scooters-in-lisbon-9003')), S(48.0, 50.7, T('m17426'), {zoomIn: false, startFrom: 150}), S(50.7, 55.7, P('riso'), {focusY: 30}),
  ],
  overlays: [
    {t: 'hcard', from: 0, to: 3.9, label: 'ENVIASTE MUITAS MENSAGENS?', q: 'ESTRAGASTE|TUDO?', qAt: 2.6, emph: ['TUDO?']},
    {t: 'phone', from: 8.4, to: 13.8, name: 'Tiago', status: 'visto pela última vez às 22:15', top: 160, msgs: [
      {me: true, text: 'Desculpa', at: 9.0, hora: '23:10'},
      {me: true, text: 'Eu sei que exagerei', at: 9.8, hora: '23:11'},
      {me: true, text: 'Esquece o que eu disse', at: 10.6, hora: '23:14'},
      {me: true, text: 'Ou não 😅', at: 11.4, hora: '23:15'},
      {me: true, text: 'Estás chateado?', at: 12.4, hora: '23:31'},
    ]},
    NOME(13.8, 19.7), NOME(19.7, 25.1),
    {t: 'selo', from: 27.6, to: 32.4, text: '1 · AGUENTA A VONTADE'},
    {t: 'phone', from: 32.4, to: 45.8, name: 'Tiago', status: 'online', top: 160, msgs: [
      {me: true, text: 'Desculpa', at: 32.4, del: 34.4, hora: '23:10'},
      {me: true, text: 'Eu sei que exagerei', at: 32.4, del: 34.4, hora: '23:11'},
      {me: true, text: 'Estás chateado?', at: 32.4, del: 34.4, hora: '23:31'},
      {me: true, text: 'Fui parar sem querer àquela pastelaria de que tu gostas tanto. Lembrei-me daquele dia.', typed: 37.3, at: 41.0, hora: '17:32'},
      {text: 'Qual dia? 😏 Conta!', at: 42.7, hora: '17:33'},
    ], typing: [[41.6, 42.7]]},
    NOME(50.7, 55.7),
    CTA(55.7, 61.6, 'sorriso', 'RECOMEÇA DA MANEIRA CERTA, COM ELE A VIR TER CONTIGO'),
  ],
  sfx: [{at: 0, name: 'riser'}, {at: 2.6, name: 'pop'}, {at: 9.0, name: 'pop'}, {at: 9.8, name: 'pop'}, {at: 10.6, name: 'pop'}, {at: 11.4, name: 'pop'}, {at: 12.4, name: 'pop'}, {at: 41.0, name: 'pop'}, {at: 42.7, name: 'ding'}, {at: 56.0, name: 'ding'}],
};

// MS06 — Ele está com outra
export const MS06: Config = {
  ...base, audio: 'audio/ms06.mp3', words: ms06 as any, music: 'audio/m854.mp3', musicVol: 0.155, dur: 60.8,
  keys: ['OUTRA', 'ESCOLHA', 'IMPLORAR', 'STORIES', 'ESTÔMAGO', 'NOVIDADE', 'INALCANÇÁVEL', 'DESAPARECE', 'MÚSICA', 'RÁDIO', 'DESAFINAR', 'BOM', 'MAGIA', 'CERTAS?', '50'],
  scenes: [
    S(0, 1.7, T('m3916')), S(1.7, 6.2, T('m41744'), {zoomIn: false, startFrom: 120}), S(6.2, 7.4, P('telemovel'), {focusY: 30}), S(7.4, 11.1, T('m21840'), {zoomIn: false, startFrom: 90}),
    S(11.1, 13.9, T('m14669'), {startFrom: 60}), S(13.9, 18.7, T('m1168'), {zoomIn: false, startFrom: 90}), S(18.7, 24.0, T('cvthe-incoming-waves-of-the-ocean-gently-splash-onto-the-shore-3079'), {startFrom: 120}), S(24.0, 28.2, T('m3977'), {zoomIn: false}),
    S(28.2, 35.0, T('m3438')), S(35.0, 41.7, T('m17426'), {zoomIn: false}), S(41.7, 48.6, T('m3978'), {startFrom: 100}), S(48.6, 53.3, T('cvurban-life-coffee-and-connectivity'), {startFrom: 120}), S(53.3, 55.2, T('m1793'), {zoomIn: false, startFrom: 120}),
    S(55.2, 57.3, T('m4915'), {startFrom: 150}),
  ],
  overlays: [
    {t: 'hsticker', from: 0, to: 1.7, items: [{text: 'HÁ OUTRA', at: 0, size: 96}, {text: 'POR PERTO?', at: 0.8, yellow: true, size: 130}]},
    NOME(6.2, 7.4),
    {t: 'phone', from: 11.1, to: 13.9, name: 'Tiago', status: 'online', top: 160, msgs: [{me: true, text: 'Quem é esta?', typed: 11.7, until: 12.9, at: 99, hora: '22:40'}]},
    {t: 'phone', from: 28.2, to: 41.7, name: 'Tiago', status: 'online', top: 160, msgs: [
      {me: true, text: 'Passou aquela música na rádio. Lembrei-me da tua voz a desafinar 😂', typed: 32.1, at: 35.7, hora: '18:20'},
      {text: 'Ahah não acredito 😂 Qual música?', at: 37.3, hora: '18:21'},
    ], typing: [[36.3, 37.3]]},
    {t: 'phone', from: 41.7, to: 48.6, name: 'Tiago', status: 'online', top: 160, msgs: [
      {text: 'Estás aí?', at: 42.6, hora: '21:05'},
      {text: 'Porque é que não me respondes? 🙈', at: 46.3, hora: '22:40'},
    ]},
    CTA(57.3, 60.8, 'cafe', 'EU PREPAREI 50 MENSAGENS PARA TI'),
  ],
  sfx: [{at: 0, name: 'boom'}, {at: 0.8, name: 'pop'}, {at: 35.7, name: 'pop'}, {at: 37.3, name: 'ding'}, {at: 42.6, name: 'ding'}, {at: 46.3, name: 'ding'}, {at: 57.6, name: 'ding'}],
};

// MS07 — A Marta conta a história dela (gancho gravado: variação 1)
export const MS07: Config = {
  ...base, audio: 'audio/ms07.mp3', words: ms07 as any, music: 'audio/m601.mp3', musicVol: 0.059, dur: 50.1,
  keys: ['RESPONDO?', 'RESPOSTAS', 'MARTA', 'SECO', 'SATISFAÇÕES', 'DESAPARECER', 'LEVE', 'EXIGÊNCIAS', 'SÉRIA', 'AMANHÃ', '50', 'CASAMENTO', 'PÉS'],
  scenes: [
    S(0, 2.0, T('m20311'), {startFrom: 90}), S(2.0, 6.4, P('selfie'), {focusY: 30, zoomIn: false}), S(6.4, 7.6, P('cafe'), {focusY: 30}), S(7.6, 10.9, T('m4808'), {zoomIn: false, startFrom: 120}),
    S(10.9, 13.8, T('m3978'), {startFrom: 60}), S(13.8, 18.9, T('m2846'), {zoomIn: false, startFrom: 120}), S(18.9, 22.5, P('rua'), {focusY: 25}), S(22.5, 27.0, T('cvtexting-on-the-go'), {zoomIn: false, startFrom: 120}),
    S(27.0, 33.8, T('m43935'), {startFrom: 90}), S(33.8, 37.4, T('cvurban-life-coffee-and-connectivity'), {zoomIn: false}), S(37.4, 41.2, P('caderno'), {focusY: 35}), S(41.2, 45.4, T('m1168'), {zoomIn: false}),
  ],
  overlays: [
    {t: 'hbalao', from: 0, to: 2.0, who: 'Inês', text: 'O que é que eu lhe respondo?', hora: '23:58'},
    NOME(2.0, 6.4), NOME(6.4, 7.6),
    {t: 'phone', from: 13.8, to: 18.9, name: 'Rui', status: 'visto pela última vez às 23:12', top: 160, msgs: [
      {me: true, text: 'Estás bem?', at: 14.0, hora: '23:20'},
      {me: true, text: 'Porque não respondes?', at: 14.9, hora: '23:41'},
      {me: true, text: 'Fiz alguma coisa?', at: 15.8, hora: '23:52'},
      {me: true, text: '???', at: 16.8, hora: '00:30'},
    ]},
    NOME(18.9, 22.5),
    {t: 'phone', from: 27.0, to: 33.8, name: 'Rui', status: 'online', top: 160, msgs: [
      {me: true, text: 'Tenho uma pergunta muito séria para te fazer… mas só amanhã.', typed: 27.1, at: 30.5, hora: '22:47'},
      {text: 'Agora não vou dormir 😂 Diz já!', at: 31.9, hora: '22:48'},
    ], typing: [[30.9, 31.9]]},
    {t: 'counter', from: 33.9, to: 37.4, value: 50, label: 'MENSAGENS PRONTAS'},
    NOME(37.4, 41.2),
    CTA(45.4, 50.1, 'sorriso', 'COPIA O TEXTO CERTO E VÊ-O A BEIJAR-TE OS PÉS'),
  ],
  sfx: [{at: 0, name: 'pop'}, {at: 14.0, name: 'pop'}, {at: 14.9, name: 'pop'}, {at: 15.8, name: 'pop'}, {at: 16.8, name: 'pop'}, {at: 30.5, name: 'pop'}, {at: 31.9, name: 'ding'}, {at: 45.7, name: 'ding'}],
};
