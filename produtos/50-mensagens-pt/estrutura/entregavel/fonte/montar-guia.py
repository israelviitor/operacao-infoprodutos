"""Monta o entregável principal (PT-PT) a partir de traducao/pt-PT/mensagens-50-final.md:
- final/guia-50-mensagens.html  -> versão interativa (mesmo formato do protótipo), publicada como Artifact
- fonte/html/guia-50-mensagens-pdf.html -> versão de impressão, convertida em final/guia-50-mensagens.pdf
Uso: python3 montar-guia.py && NODE_PATH=$(npm root -g) node ../../../../../ferramentas/... (ver pdf.js ao lado)
"""
import json, os, re, html

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.join(AQUI, '..', '..', '..')  # produtos/50-mensagens-pt
SRC = os.path.join(RAIZ, 'traducao', 'pt-PT', 'mensagens-50-final.md')
FINAL = os.path.join(AQUI, '..', 'final')
HTMLDIR = os.path.join(AQUI, 'html')
os.makedirs(FINAL, exist_ok=True); os.makedirs(HTMLDIR, exist_ok=True)

md = open(SRC, encoding='utf-8').read()
unq = lambda s: re.sub(r'^["“](.*)["”]$', r'\1', s.strip())

# ---------- Como usar e gatilhos
como = re.findall(r'^\d\. \*\*(.+?)\*\*\s*(.+)$', md.split('## Como usar')[1].split('###')[0], re.M)
gat = re.findall(r'^\| \*\*(.+?)\*\* \| (.+?) \|$', md, re.M)

# ---------- mensagens
cats = []
for bloco in re.split(r'\n(?=## \d\. )', md)[1:]:
    m = re.match(r'## (\d)\. (.+?) \((\d+)\)', bloco)
    n, nome, qtd = int(m.group(1)), m.group(2), int(m.group(3))
    itens = []
    for it in re.split(r'\n(?=\*\*\d\.\d )', bloco)[1:]:
        cab = re.match(r'\*\*(\d\.\d) — (.+?)\*\*', it)
        campos = dict(re.findall(r'^- (Situação|Mensagem|Gatilho|Porque funciona|Adapta): (.+)$', it, re.M))
        se = re.search(r'^- (Se ele[^:]*?): (.+)$', it, re.M)
        msg = campos['Mensagem'].strip()
        att = None
        a = re.match(r'^\((.+?)\) \+ (.+)$', msg)
        if a:
            att, msg = a.group(1), a.group(2)
        cap = lambda t: (t[:1].upper() + t[1:]) if t else t
        itens.append({
            'id': cab.group(1), 'title': unq(cab.group(2)), 'sit': cap(campos['Situação'].strip()),
            'att': cap(att) if att else None, 'msg': unq(msg), 'gat': campos['Gatilho'].strip().rstrip('.'),
            'why': cap(campos['Porque funciona'].strip()), 'ifq': se.group(1), 'if': cap(se.group(2).strip()),
            'adapt': cap(campos.get('Adapta', '').strip()) or None,
        })
    assert len(itens) == qtd, (nome, len(itens), qtd)
    cats.append({'n': n, 'name': nome, 'items': itens})
total = sum(len(c['items']) for c in cats)
assert total == 50, total
assert len(como) == 5 and len(gat) == 8, (len(como), len(gat))
json.dump({'cats': cats, 'como': como, 'gat': gat}, open(os.path.join(AQUI, 'mensagens-pt.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

GCOR = [["Curiosidade", "#e9a23b"], ["Leveza", "#3fb5a3"], ["Escassez", "#e05d6f"], ["Reciprocidade", "#5b8def"],
        ["Nostalgia", "#a17cd6"], ["Ligação", "#a17cd6"], ["Desafio", "#f07c3a"], ["Desejo", "#d6458d"], ["Autonomia", "#4aa85a"]]
FILT = ["Curiosidade", "Leveza", "Escassez", "Reciprocidade", "Nostalgia / ligação", "Desafio", "Desejo", "Autonomia"]
e = lambda s: html.escape(s or '', quote=True)
cor = lambda t: next((c for n, c in GCOR if n.lower() in t.lower()), '#8696a0')

# ---------- versão interativa
regras_curtas = [("Uma de cada vez", "Enviaste, larga o telemóvel."), ("Pela situação", "Cada mensagem diz o momento certo."),
                 ("À tua maneira", "Muda as palavras, não a ideia."), ("Nunca cobres", "Nada de “porque é que não respondeste?”."),
                 ("Sem resposta?", "Espera 3 a 5 dias e usa outra.")]
gat_html = ''.join(f'<li><b><i style="background:{cor(g)}"></i>{e(g)}</b>{e(t)}</li>' for g, t in gat)
inter = open(os.path.join(AQUI, 'guia-template.html'), encoding='utf-8').read()
inter = (inter.replace('__REGRAS__', ''.join(f'<li><b>{e(a)}</b>{e(b)}</li>' for a, b in regras_curtas))
         .replace('__GATILHOS__', gat_html)
         .replace('__DATA__', json.dumps(cats, ensure_ascii=False))
         .replace('__GCOR__', json.dumps(GCOR, ensure_ascii=False))
         .replace('__FILT__', json.dumps(FILT, ensure_ascii=False)))
open(os.path.join(FINAL, 'guia-50-mensagens.html'), 'w', encoding='utf-8').write(inter)

# ---------- versão para PDF
def card(m):
    tags = ''.join(f'<span class="tag" style="--c:{cor(t)}">{e(t.strip())}</span>' for t in re.split(r'\s\+\s', m['gat']))
    return f'''<article class="card"><div class="chat"><div class="head"><span class="num">{e(m["id"])}</span><span class="ttl">{e(m["title"])}</span></div>
<div class="sit">{e(m["sit"])}</div>{f'<div class="att">{e(m["att"])}</div>' if m["att"] else ''}
<div class="out">{e(m["msg"])}<span class="tm">enviada <b>✓✓</b></span></div></div>
<div class="body"><div class="tags">{tags}</div><p class="row"><b>Porque funciona</b>{e(m["why"])}</p>
<p class="row"><b>{e(m["ifq"])}</b>{e(m["if"])}</p>{f'<p class="row"><b>Adapta</b>{e(m["adapt"])}</p>' if m["adapt"] else ''}</div></article>'''

paginas = ''.join(
    f'<section class="cat"><h2><span>{c["n"]}</span>{e(c["name"])}<small>{len(c["items"])} mensagens</small></h2>'
    f'<div class="grid">{"".join(card(m) for m in c["items"])}</div></section>' for c in cats)
indice = ''.join(f'<li><span>{c["n"]}</span>{e(c["name"])}<small>{c["items"][0]["id"]} a {c["items"][-1]["id"]}</small></li>' for c in cats)
pdf = open(os.path.join(AQUI, 'guia-template-pdf.html'), encoding='utf-8').read()
pdf = (pdf.replace('__COMO__', ''.join(f'<li><b>{e(a)}</b> {e(b)}</li>' for a, b in como))
       .replace('__GATILHOS__', gat_html).replace('__INDICE__', indice).replace('__PAGINAS__', paginas))
open(os.path.join(HTMLDIR, 'guia-50-mensagens-pdf.html'), 'w', encoding='utf-8').write(pdf)
print('ok', total, 'mensagens ·', len(cats), 'categorias')
