"""Monta os 6 bónus do Plus e os 3 order bumps (PT-PT) no padrão visual do guia principal.
Entrada: traducao/pt-PT/bonus-plus-conteudo-final.md e bumps-novos-final.md (notas ">" são internas e saem).
Saída: final/<peca>.html (documento completo, interativo e pronto para imprimir) — o PDF sai do mesmo HTML (gerar-pdf-pecas.js).
Uso: python3 montar-pecas.py && NODE_PATH=$(npm root -g) node gerar-pdf-pecas.js
"""
import html, json, os, re

AQUI = os.path.dirname(os.path.abspath(__file__))
TRAD = os.path.join(AQUI, '..', '..', '..', 'traducao', 'pt-PT')
FINAL = os.path.join(AQUI, '..', 'final')
os.makedirs(FINAL, exist_ok=True)

PECAS = [  # (prefixo do título no md, slug, sobretítulo mostrado à cliente)
    ('Bónus 1 ·', 'bonus-1-guia-de-emergencia', 'Bónus 1 · Pacote Plus'),
    ('Bónus 2 ·', 'bonus-2-formula-do-controlo-emocional', 'Bónus 2 · Pacote Plus'),
    ('Bónus 3 ·', 'bonus-3-desvendar-a-concorrencia', 'Bónus 3 · Pacote Plus'),
    ('Bónus 4 ·', 'bonus-4-comeca-por-aqui', 'Bónus 4 · Pacote Plus'),
    ('Bónus 5 ·', 'bonus-5-ele-deixou-te-no-visto', 'Bónus 5 · Pacote Plus'),
    ('Bónus 6 ·', 'bonus-6-ja-enviei-mensagens-a-mais', 'Bónus 6 · Pacote Plus'),
    ('Order bump (4,90 €) · Respostas', 'extra-respostas-prontas', 'Extra · Mensagens Secretas'),
    ('Order bump (4,90 €) · Plano', 'extra-plano-contacto-zero-7-dias', 'Extra · Mensagens Secretas'),
    ('Order bump (5,90 €) ·', 'extra-o-que-ele-quis-dizer', 'Extra · Mensagens Secretas'),
]
ROTULO = {'A': 'A · Porta aberta', 'B': 'B · Com limite', 'C': 'C · Sem pressa'}

def blocos_md():
    texto = ''
    for f in ('bonus-plus-conteudo-final.md', 'bumps-novos-final.md'):
        texto += '\n' + open(os.path.join(TRAD, f), encoding='utf-8').read()
    partes = re.split(r'\n(?=# )', texto)
    out = {}
    for p in partes:
        t = p.strip().split('\n')[0]
        for pref, slug, kicker in PECAS:
            if t.startswith('# ' + pref):
                titulo = re.sub(r'^# (Bónus \d · |Order bump \([\d,]+ €\) · )', '', t)
                corpo = '\n'.join(l for l in p.strip().split('\n')[1:] if not l.startswith('>'))
                out[slug] = (kicker, titulo, corpo)
    assert len(out) == 9, sorted(out)
    return out

def inline(s):
    s = html.escape(s, quote=False)
    s = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', s)
    s = re.sub(r'(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])', r'<i>\1</i>', s)
    return s

def balao(letra, resto):
    """Item '**A:** "texto" (nota)' -> rótulo + balão enviado + botão copiar. Devolve None se não houver citação."""
    m = re.match(r'^(\([^)]*\)\s*)?(.*?)"(.+)"(.*)$', resto)
    if not m:
        return None
    antes = ((m.group(1) or '') + m.group(2)).strip()
    msg, depois = m.group(3), m.group(4).strip()
    nota = ' '.join(x for x in (antes, depois) if x)
    return (f'<div class="resp"><span class="rot">{ROTULO.get(letra, letra)}</span>'
            + (f'<p class="nota">{inline(nota)}</p>' if nota else '')
            + f'<div class="out">{html.escape(msg)}<span class="tm">enviada<b>✓✓</b></span></div>'
            + f'<button class="copy" data-t="{html.escape(msg, quote=True)}">Copiar resposta</button></div>')

def render(corpo):
    """Markdown simples -> HTML. Seções '## ' viram cartões; '### ' viram subcartões."""
    linhas = corpo.split('\n')
    out, secoes, i = [], [], 0
    aberto = {'sec': False, 'sub': False}
    def fecha(n):
        if n in ('sub', 'sec') and aberto['sub']:
            out.append('</div>'); aberto['sub'] = False
        if n == 'sec' and aberto['sec']:
            out.append('</section>'); aberto['sec'] = False
    while i < len(linhas):
        l = linhas[i]
        if not l.strip() or l.strip() == '---':
            i += 1; continue
        if l.startswith('## '):
            fecha('sec')
            t = l[3:].strip(); sid = f's{len(secoes) + 1}'
            secoes.append((sid, re.sub(r'\s*\(.*?\)$', '', t)))
            ele = re.match(r'^\d+\. Ele enviou: "(.+)"$', t)
            out.append(f'<section class="sec" id="{sid}"><h2>{inline(t)}</h2>')
            if ele:
                out.append(f'<div class="in">{html.escape(ele.group(1))}<span class="tm">recebida</span></div>')
            aberto['sec'] = True; i += 1; continue
        if l.startswith('### '):
            fecha('sub')
            out.append(f'<div class="sub"><h3>{inline(l[4:].strip())}</h3>'); aberto['sub'] = True; i += 1; continue
        if l.startswith('|'):
            rows = []
            while i < len(linhas) and linhas[i].startswith('|'):
                if not re.match(r'^\|[\s\-:|]+\|$', linhas[i]):
                    rows.append([c.strip() for c in linhas[i].strip('|').split('|')])
                i += 1
            th = ''.join(f'<th>{inline(c)}</th>' for c in rows[0])
            tb = ''.join('<tr>' + ''.join(f'<td data-l="{html.escape(rows[0][k], quote=True)}">{inline(c)}</td>' for k, c in enumerate(r)) + '</tr>' for r in rows[1:])
            out.append(f'<div class="scroll"><table class="stack"><thead><tr>{th}</tr></thead><tbody>{tb}</tbody></table></div>'); continue
        if re.match(r'^\s*(- |\d+\. )', l):
            # lista (com subníveis por indentação de 2 espaços)
            itens = []
            while i < len(linhas) and re.match(r'^\s*(- |\d+\. )', linhas[i]):
                ind = len(linhas[i]) - len(linhas[i].lstrip())
                ordem = bool(re.match(r'^\s*\d+\. ', linhas[i]))
                txt = re.sub(r'^\s*(- |\d+\. )', '', linhas[i])
                itens.append((ind // 2, ordem, txt)); i += 1
            def lista(k, nivel):
                tag = 'ol' if itens[k][1] else 'ul'
                h = [f'<{tag}>']
                while k < len(itens) and itens[k][0] >= nivel:
                    if itens[k][0] > nivel:
                        sub, k = lista(k, itens[k][0]); h[-1] = h[-1][:-5] + sub + '</li>'; continue
                    txt = itens[k][2]
                    m = re.match(r'^\*\*([ABC]):\*\*\s*(.+)$', txt)
                    b = balao(m.group(1), m.group(2)) if m else None
                    if b:
                        h.append(f'<li class="li-resp">{b}</li>')
                    elif txt.startswith('[ ] '):
                        h.append(f'<li class="chk"><span class="box"></span>{inline(txt[4:])}</li>')
                    else:
                        h.append(f'<li>{inline(txt)}</li>')
                    k += 1
                h.append(f'</{tag}>')
                return ''.join(h), k
            h, _ = lista(0, itens[0][0]); out.append(h); continue
        # parágrafo (junta linhas seguidas)
        par = [l.strip()]; i += 1
        while i < len(linhas) and linhas[i].strip() and not re.match(r'^(#|\||\s*- |\s*\d+\. |---)', linhas[i]):
            par.append(linhas[i].strip()); i += 1
        out.append(f'<p>{inline(" ".join(par))}</p>')
    fecha('sec')
    return '\n'.join(out), secoes

TEMPLATE = open(os.path.join(AQUI, 'pecas-template.html'), encoding='utf-8').read()
indice = []
for pref, slug, kicker in PECAS:
    k, titulo, corpo = blocos_md()[slug]
    corpo_html, secoes = render(corpo)
    nav = ''.join(f'<a href="#{sid}">{html.escape(t)}</a>' for sid, t in secoes)
    doc = (TEMPLATE.replace('__TITULO__', html.escape(titulo)).replace('__KICKER__', html.escape(kicker))
           .replace('__NAV__', nav).replace('__CORPO__', corpo_html))
    open(os.path.join(FINAL, slug + '.html'), 'w', encoding='utf-8').write(doc)
    indice.append({'slug': slug, 'kicker': kicker, 'titulo': titulo, 'secoes': len(secoes)})
    print(f'{slug}.html · {len(secoes)} secções · {doc.count("class=\"copy\"")} botões de copiar')
json.dump(indice, open(os.path.join(AQUI, 'pecas.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
