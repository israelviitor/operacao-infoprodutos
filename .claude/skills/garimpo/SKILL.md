---
name: garimpo
description: Garimpo de demanda escondida da Mineração. Depois que o dono escolhe uma oferta para modelar, pesquisa no mesmo nicho (comentários do YouTube/TikTok/Instagram, buscas do Google, fóruns, avaliações) um sub-público pedindo algo que quase ninguém vende, confere a concorrência e entrega o ângulo de modelagem vencedor. Use quando o dono digitar "/garimpo <oferta>" ou pedir "garimpo", "demanda escondida", "ângulo vencedor", "sub-nicho".
---

# Garimpo (atalho da Mineração)

O dono digita só `/garimpo <oferta>`, por exemplo `/garimpo oferta 7`, `/garimpo 3, 7 e 12` ou `/garimpo <nome da oferta>`. Tudo o mais vem daqui.

## Passo 0 — Contexto
1. `git pull origin main`.
2. Leia `regras/geral.md` e `regras/mineracao.md`.
3. Ache a oferta:
   - pelo número ou nome, na leva mais recente de `produtos/_mineracao/*/OFERTAS-APROVADAS.md` (ou `AVALIACAO-MODELAGEM.md`);
   - se o dono der uma data ("oferta 7 de 25/11"), use a leva daquela data;
   - se o nome bater com mais de uma oferta, pergunte qual é, em 1 linha.
4. Anote o nicho, o público, o mercado (país e `PAIS` da Biblioteca) e a promessa da oferta.

## Passo 1 — Garimpo
Siga `.claude/skills/diretor-mineracao/especialistas/demanda-escondida.md` por inteiro:
- os alunos garimpam em paralelo, um por fonte;
- agrupe os achados por sub-público;
- confira a concorrência na Biblioteca (`ferramentas/biblioteca-anuncios.js`);
- classifique cada sub-público.

**Não parta de nenhum público pré-definido.** O sub-público vem dos dados, nunca de suposição (os exemplos dos arquivos são só ilustração). Com várias ofertas, faça um garimpo por oferta.

## Passo 2 — Comitê
Passe a tabela ao `comite-revisor`, com o critério "demanda comprovada em várias fontes × concorrência fraca × risco de anúncio". Ele corta o que não tem evidência.

## Passo 3 — Entrega
- Salve em `produtos/_mineracao/<data>/GARIMPO-<oferta>.md`. Faça commit e push.
- Responda ao dono no formato do CLAUDE.md:
  - **Pronto:** o ângulo vencedor (ou "nenhum vencedor claro") em 3 linhas: para quem, qual promessa, quanto do produto original aproveita.
  - **Decisões suas:** modelar a oferta original ou o ângulo vencedor.
  - **Riscos:** de anúncio, se houver, e as lacunas (ex.: comentários do TikTok que exigem login).
- **Não monte o dossiê.** Isso vem depois da decisão do dono, pelo `/diretor-mineracao`.
