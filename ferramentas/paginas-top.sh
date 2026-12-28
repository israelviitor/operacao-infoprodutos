#!/usr/bin/env bash
# Uso: [CHROME_PERFIL=...] PAIS=BR ./paginas-top.sh <ranking.json> <pasta_paginas> <top_N> <pausa_s>
# Roda `biblioteca-anuncios.js pagina` para cada página das top_N ofertas do ranking (escala-por-dominio.py). Retoma de onde parou.
R=$1; O=$2; N=${3:-40}; PA=${4:-20}; F=$(cd "$(dirname "$0")" && pwd); mkdir -p "$O"
TO=""; command -v timeout >/dev/null && TO="timeout 150"; [ -z "$TO" ] && command -v gtimeout >/dev/null && TO="gtimeout 150"
for id in $(python3 -c "import json,sys;r=json.load(open('$R'))[:$N];print(' '.join(dict.fromkeys(p for o in r for p in o['paginas'] if p)))"); do
  grep -q '"total":[1-9]' "$O/$id.json" 2>/dev/null && continue
  PAIS=${PAIS:-BR} $TO node "$F/biblioteca-anuncios.js" pagina "$id" > "$O/$id.json" 2>/dev/null
  echo "$(date +%H:%M) $id $(head -c 40 "$O/$id.json")"; sleep "$PA"
done; echo FIM
