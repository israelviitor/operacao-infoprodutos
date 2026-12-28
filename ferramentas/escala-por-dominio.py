"""Ranking de escala por oferta (domínio da landing), somando páginas diferentes.

Uso: python3 escala-por-dominio.py <pasta_bruto> <saida.json> [--paginas <pasta_paginas>]
Sinais (em ordem de peso): anúncios ativos da oferta (soma de criativos_iguais de todos os anúncios vistos),
criativos duplicados (maior collation_count), idade do anúncio mais antigo ainda ativo, nº de páginas.
Com --paginas, soma também o total ativo de cada página (arquivos <page_id>.json de `biblioteca-anuncios.js pagina`).
"""
import json, pathlib, re, sys
from datetime import date
from urllib.parse import urlparse

a = sys.argv[1:]
pasta, saida = pathlib.Path(a[0]), pathlib.Path(a[1])
pags = pathlib.Path(a[a.index('--paginas') + 1]) if '--paginas' in a else None
GEN = re.compile(r'(facebook|instagram|fb\.me|wa\.me|whatsapp|bit\.ly|linktr|youtube|tiktok|google|apple\.com|amazon|mercadolivre|shopee)', re.I)

def dom(ad):
    u = ad.get('link') or ''
    h = urlparse(u).netloc.lower().removeprefix('www.') if u.startswith('http') else ''
    return h or (ad.get('dominio') or '').lower().removeprefix('www.')

ofertas, vistos = {}, set()
for f in sorted(pasta.glob('*.json')):
    try:
        d = json.loads(f.read_text())
    except Exception:
        continue
    for ad in d.get('anuncios') or []:
        if ad['id'] in vistos:
            continue
        vistos.add(ad['id'])
        h = dom(ad)
        if not h or GEN.search(h):
            continue
        o = ofertas.setdefault(h, {'dominio': h, 'anuncios_vistos': 0, 'soma_criativos': 0, 'max_criativos': 0,
                                   'inicio_mais_antigo': '9999', 'paginas': {}, 'termos': set(), 'exemplo_anuncio': None,
                                   'exemplo_link': ad.get('link'), 'texto': (ad.get('texto') or '')[:200]})
        c = ad.get('criativos_iguais') or 1
        o['anuncios_vistos'] += 1
        o['soma_criativos'] += c
        if c >= o['max_criativos']:
            o['max_criativos'], o['exemplo_anuncio'] = c, ad['id']
        ini = ad.get('inicio') or '9999'
        o['inicio_mais_antigo'] = min(o['inicio_mais_antigo'], ini)
        o['paginas'][ad.get('page_id')] = ad.get('anunciante')
        o['termos'].add(f.stem)

hoje = date.today()
for o in ofertas.values():
    o['termos'] = sorted(o['termos'])
    o['n_paginas'] = len(o['paginas'])
    try:
        o['dias_mais_antigo'] = (hoje - date.fromisoformat(o['inicio_mais_antigo'][:10])).days
    except ValueError:
        o['dias_mais_antigo'] = None
    tot = None
    if pags:
        ts = []
        for pid in o['paginas']:
            p = pags / f'{pid}.json'
            if p.exists():
                try:
                    ts.append(json.loads(p.read_text()).get('total'))
                except Exception:
                    pass
        tot = sum(t for t in ts if t) if ts else None
    o['total_paginas_ativas'] = tot

rank = sorted(ofertas.values(), key=lambda o: (-(o['total_paginas_ativas'] or o['soma_criativos']), -o['max_criativos'], -(o['dias_mais_antigo'] or 0)))
saida.write_text(json.dumps(rank, ensure_ascii=False, indent=1))
for o in rank[:40]:
    print(f"{o['dominio'][:40]:40} | criativos={o['soma_criativos']:4} max={o['max_criativos']:3} | páginas={o['n_paginas']:2} | total={o['total_paginas_ativas']} | {o['dias_mais_antigo']}d | ex={o['exemplo_anuncio']}")
