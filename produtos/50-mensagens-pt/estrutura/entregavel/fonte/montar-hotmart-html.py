"""Versão do guia para colar no campo HTML da Área de Membros da Hotmart: 8 aulas, uma por categoria.
Só estilos inline (sem <head>, <style>, <script> nem fontes externas). Lê mensagens-pt.json (gerado por montar-guia.py).
Uso: python3 montar-guia.py && python3 montar-hotmart-html.py [LIMITE]
"""
import html, json, os, re, sys, unicodedata

AQUI = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(AQUI, '..', 'final', 'hotmart-html')
os.makedirs(OUT, exist_ok=True)
LIMITE = int(sys.argv[1]) if len(sys.argv) > 1 else 0
d = json.load(open(os.path.join(AQUI, 'mensagens-pt.json'), encoding='utf-8'))
e = lambda s: html.escape(s or '', quote=False)

# cores do guia
VERDE, BOLHA, FUNDO, CINZA, LINHA = '#008069', '#d9fdd3', '#efeae2', '#54656f', '#e3ddd3'
COR = {'curiosidade': '#e9a23b', 'leveza': '#3fb5a3', 'escassez': '#e05d6f', 'reciprocidade': '#5b8def', 'nostalgia': '#a17cd6',
       'ligação': '#a17cd6', 'desafio': '#f07c3a', 'desejo': '#d6458d', 'autonomia': '#4aa85a'}
def cor(t):
    return next((c for k, c in COR.items() if k in t.lower()), CINZA)

def slug(s):
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')

def tags(gat):
    return ' + '.join(f'<b style="color:{cor(t)}">{e(t.strip())}</b>' for t in re.split(r'\s\+\s', gat))

def linha(rot, txt):
    return f'<p style="margin:0 0 6px"><b style="color:{CINZA}">{e(rot)}:</b> {e(txt)}</p>'

def mensagem(m):
    att = (f'<p style="text-align:right;margin:0 0 6px"><i style="background:{BOLHA};padding:4px 8px;border-radius:8px;color:{CINZA}">📷 {e(m["att"])}</i></p>'
           if m.get('att') else '')
    return (f'<div style="background:#fff;border-radius:12px;margin:0 0 14px">'
            f'<div style="background:{FUNDO};padding:10px;border-radius:12px 12px 0 0">'
            f'<p style="margin:0 0 6px"><b style="color:{VERDE}">{e(m["id"])}</b> <b>{e(m["title"])}</b></p>'
            f'<p style="text-align:center;margin:0 0 8px;font-size:13px;color:{CINZA}">{e(m["sit"])}</p>{att}'
            f'<p style="margin:0 0 0 12%;background:{BOLHA};border-radius:10px 0 10px 10px;padding:8px 10px;font-size:16px">{e(m["msg"])} <span style="color:#53bdeb">✓✓</span></p>'
            f'</div><div style="padding:10px;font-size:15px">'
            f'<p style="margin:0 0 6px">{tags(m["gat"])}</p>'
            f'{linha("Porque funciona", m["why"])}{linha(m["ifq"], m["if"])}{linha("Adapta", m["adapt"]) if m.get("adapt") else ""}'
            f'</div></div>')

rel = []
for c in d['cats']:
    intro = (f'<p style="margin:0 0 12px;color:{CINZA}">Escolhe a mensagem pela situação, não pela ordem. '
             f'Para copiar, toca e segura no texto do balão verde. Uma mensagem de cada vez.</p>')
    corpo = (f'<div style="background:{FUNDO};border-radius:14px;padding:12px;font-family:Arial,sans-serif;color:#111b21;line-height:1.45">'
             f'<p style="margin:0 0 4px;font-size:13px;color:{VERDE}"><b>Categoria {c["n"]} de 8 · {len(c["items"])} mensagens</b></p>'
             f'<p style="margin:0 0 8px;font-size:22px"><b>{e(c["name"])}</b></p>{intro}'
             + ''.join(mensagem(m) for m in c['items']) + '</div>')
    nome = f'aula-{c["n"]}-{slug(c["name"])}.html'
    open(os.path.join(OUT, nome), 'w', encoding='utf-8').write(corpo)
    rel.append((nome, len(corpo), len(re.sub(r'<[^>]+>', '', html.unescape(corpo)))))
for nome, n, t in rel:
    aviso = '  ACIMA DO LIMITE' if LIMITE and n > LIMITE else ''
    print(f'{nome}: {n} caracteres de HTML ({t} de texto visível){aviso}')
