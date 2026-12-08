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
    return ' '.join(f'<span style="display:inline-block;margin:0 4px 4px 0;padding:1px 9px;border-radius:99px;border:1px solid {cor(t)};font-size:13px">{e(t.strip())}</span>'
                    for t in re.split(r'\s\+\s', gat))

def linha(rot, txt):
    return f'<p style="margin:0 0 8px;font-size:15px"><b style="display:block;font-size:13px;color:{CINZA}">{e(rot)}</b>{e(txt)}</p>'

def mensagem(m):
    att = (f'<div style="text-align:right;margin:0 0 6px"><span style="display:inline-block;max-width:80%;background:{BOLHA};border-radius:8px;padding:6px 10px;font-size:13px;color:{CINZA};font-style:italic">📷 {e(m["att"])}</span></div>'
           if m.get('att') else '')
    return (f'<div style="background:#fff;border:1px solid {LINHA};border-radius:12px;margin:0 0 16px;overflow:hidden">'
            f'<div style="background:{FUNDO};padding:12px">'
            f'<p style="margin:0 0 8px;font-size:16px"><b style="color:{VERDE}">{e(m["id"])}</b> <b>{e(m["title"])}</b></p>'
            f'<p style="margin:0 0 10px;text-align:center"><span style="display:inline-block;background:#fff;border-radius:8px;padding:4px 10px;font-size:13px;color:{CINZA}">{e(m["sit"])}</span></p>'
            f'{att}<div style="text-align:right"><span style="display:inline-block;max-width:88%;text-align:left;background:{BOLHA};border-radius:10px 0 10px 10px;padding:8px 11px;font-size:16px;line-height:1.4;box-shadow:0 1px 1px rgba(0,0,0,.12)">'
            f'{e(m["msg"])}<br><span style="display:block;text-align:right;font-size:11px;color:{CINZA}">enviada <span style="color:#53bdeb">✓✓</span></span></span></div>'
            f'</div><div style="padding:12px">'
            f'<p style="margin:0 0 8px">{tags(m["gat"])}</p>'
            f'{linha("Porque funciona", m["why"])}{linha(m["ifq"], m["if"])}{linha("Adapta", m["adapt"]) if m.get("adapt") else ""}'
            f'</div></div>')

rel = []
for c in d['cats']:
    intro = (f'<p style="margin:0 0 14px;font-size:15px;color:{CINZA}">Escolhe a mensagem pela situação, não pela ordem. '
             f'Para copiar, toca e segura no texto do balão verde. Uma mensagem de cada vez.</p>')
    corpo = (f'<div style="background:{FUNDO};border-radius:14px;padding:14px;font-family:Arial,Helvetica,sans-serif;color:#111b21;line-height:1.5">'
             f'<p style="margin:0 0 4px;font-size:13px;font-weight:bold;color:{VERDE}">Categoria {c["n"]} de 8 · {len(c["items"])} mensagens</p>'
             f'<p style="margin:0 0 10px;font-size:22px;font-weight:bold">{e(c["name"])}</p>{intro}'
             + ''.join(mensagem(m) for m in c['items']) + '</div>')
    nome = f'aula-{c["n"]}-{slug(c["name"])}.html'
    open(os.path.join(OUT, nome), 'w', encoding='utf-8').write(corpo)
    rel.append((nome, len(corpo), len(re.sub(r'<[^>]+>', '', html.unescape(corpo)))))
for nome, n, t in rel:
    aviso = '  ACIMA DO LIMITE' if LIMITE and n > LIMITE else ''
    print(f'{nome}: {n} caracteres de HTML ({t} de texto visível){aviso}')
