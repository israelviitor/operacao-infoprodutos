# Roteiro de configuração na Hotmart · Mensagens Secretas (Portugal)

> Estrutura, 2026-12-08. Para o dono executar no painel (app.hotmart.com). Nós não temos acesso ao painel.
> Fontes: Central de Ajuda oficial da Hotmart, lida em 08/12/2026 (artigos no fim). O que a Central não documenta está marcado **[CONFERIR NO PAINEL]**.
> Textos de cada produto: `copy/hotmart-descricoes.md` (PT-PT, prontos para colar). Logos: `estrutura/hotmart-logos-prompts.md`.
> Arquivos para subir: `estrutura/entregavel/final/hotmart/` (um .zip por peça, cada um com a versão interativa .html e o .pdf).

## 0. O que a Hotmart mudou no plano (ler antes)
1. **MB Way não funciona no order bump.** A Hotmart aceita **Multibanco e MB Way** em Portugal nos produtos principais, mas diz que o MB Way "não está disponível para ofertas em Order Bump". Nos bumps também não entram SEPA, Klarna, Pay by Bank nem Google Pay. Quem pagar o pacote com MB Way pode não ter como levar o bump. **[CONFERIR NO PAINEL]** com uma compra teste em MB Way.
2. **A área de membros e o "Conteúdo" não aceitam HTML.** Só aceitam PDF, ePub, ZIP e outros. A entrega é feita com:
   - o **PDF** de cada peça, que abre direto;
   - um **.zip com a versão interativa** (.html + .pdf), para baixar.
   A decisão está no fim do arquivo.
3. **Garantia:** na Europa o mínimo exigido é **15 dias**, e é exatamente o que você decidiu.
4. **IVA:** por padrão, a Hotmart **soma o IVA ao preço**. Para o checkout mostrar 12,90 € e 19,90 €, como na página, escolha **"Impostos embutidos no preço"** (passo 2.4).

## 1. Os 5 produtos a cadastrar
Cada order bump precisa ser **um produto cadastrado** (no bump, você escolhe "a oferta do produto complementar").

| # | Produto (nome, igual ao logo) | Preço | Entrega |
|---|---|---|---|
| 1 | Mensagens Secretas · Pacote Básico | 12,90 € | Guia das 50 mensagens |
| 2 | Mensagens Secretas · Pacote Plus | 19,90 € | Guia + 6 bónus |
| 3 | Respostas Prontas para Quando Ele Voltar a Dar Sinal | 4,90 € | Extra |
| 4 | Plano Contacto Zero de 7 Dias | 4,90 € | Extra |
| 5 | O Que Ele Quis Dizer | 5,90 € | Extra |

## 2. Cadastro de cada produto (repetir para os 5)
Caminho: **Produtos > Cadastrar produto** (formato: eBook / produto digital, **não** "Serviço Online", que não pode ser order bump).

1. **Informações básicas:**
   - nome, como na tabela;
   - idioma Português;
   - descrição completa de `copy/hotmart-descricoes.md`;
   - imagem do produto: o logo (JPG, PNG ou GIF até 5 MB).
2. **Precificação e ofertas > Oferta principal:**
   - **moeda EUR**;
   - pagamento único;
   - valor como na tabela.
3. **Conversão de moeda:** deixe **desligada**, para o comprador em Portugal pagar em euro.
4. **Imposto:** em "Oferta principal (preço base)", marque **"Incluir imposto" / "Impostos embutidos no preço"**. Não é retroativo: faça antes da 1ª venda.
5. **Prazo para solicitação de reembolso: 15 dias** (Precificação e ofertas > Modificar > Salvar).
6. **Métodos de pagamento** (Produtos > produto > Ferramentas > Configurações da página de pagamento):
   - ative **Multibanco**, **MB Way**, cartão de crédito e débito, **PayPal** e Apple Pay (este último entra sozinho quando o checkout é elegível);
   - SEPA e Klarna são opcionais. O comprador só vê o que está disponível no país dele.
7. **Página de vendas:**
   - Básico e Plus: https://mensagenssecretas.vercel.app
   - Bumps: o mesmo link.

## 3. Entrega de cada produto
Recomendação: **Área de Membros** (ex-Hotmart Club), com um módulo por produto. O comprador recebe o acesso por e-mail.

Na página de conteúdo:
- **texto curto:** "Abre o PDF no telemóvel ou descarrega o .zip para usar a versão interativa, com botões para copiar as mensagens.";
- **materiais complementares** (até 10 arquivos, 100 MB cada; aceita PDF e ZIP).

| Produto | Módulo | Arquivos (em `estrutura/entregavel/final/`) |
|---|---|---|
| Básico | As 50 mensagens | `guia-50-mensagens.pdf` + `hotmart/guia-50-mensagens-prontas.zip` |
| Plus | As 50 mensagens | os mesmos 2 arquivos do Básico |
| Plus | Bónus (1 aula por bónus) | `bonus-1-…pdf` a `bonus-6-…pdf` + o .zip de cada um em `hotmart/` |
| Respostas Prontas | Respostas Prontas | `extra-respostas-prontas.pdf` + `hotmart/extra-respostas-prontas.zip` |
| Contacto Zero | Plano Contacto Zero | `extra-plano-contacto-zero-7-dias.pdf` + `hotmart/extra-plano-contacto-zero-7-dias.zip` |
| O Que Ele Quis Dizer | O Que Ele Quis Dizer | `extra-o-que-ele-quis-dizer.pdf` + `hotmart/extra-o-que-ele-quis-dizer.zip` |

- **Alternativa mais simples** (só PDF, sem área de membros): na aba **Conteúdo** do produto, suba os PDFs (até 20 arquivos de 250 MB). Perde-se a versão interativa.
- O Plus é um produto separado do Básico, com os 7 PDFs (guia + 6 bónus).

## 4. Order bumps (nos dois checkouts)
Caminho: **Ferramentas > Aparência da Página de Pagamento > escolher o produto (Básico; depois repetir no Plus) > Continuar > Editar > painel "Order Bump" > Selecionar Produto > escolher a oferta do bump > Inserir > Salvar > Publicar.**

| Ordem | Bump | Preço | Título da caixa | Texto da caixa |
|---|---|---|---|---|
| 1 | Respostas Prontas para Quando Ele Voltar a Dar Sinal | 4,90 € | Sim! Quero saber o que responder quando ele voltar | o "Texto da caixa" do item 3 de `copy/hotmart-descricoes.md` |
| 2 | Plano Contacto Zero de 7 Dias | 4,90 € | Sim! Quero o plano dos 7 dias de silêncio | o "Texto da caixa" do item 4 |
| 3 | O Que Ele Quis Dizer | 5,90 € | Sim! Quero perceber o que ele quis dizer | o "Texto da caixa" do item 5 |

- **Sempre desmarcados.** A Central não diz se a caixa vem marcada por padrão: **[CONFERIR NO PAINEL]** e, se houver a opção "pré-selecionado", deixe desligada.
- **3 bumps no mesmo checkout:** a Central só fala em "o produto complementar", no singular. **[CONFERIR NO PAINEL]** se o editor aceita 3. Se aceitar só 1, use o **Respostas Prontas** (é o que completa melhor os dois pacotes).
- O bump é cobrado numa transação **separada** da oferta principal.

## 5. Pixel da Meta
Caminho: **Ferramentas > Ver todas > Pixel de Rastreamento > escolher o produto > Facebook + Instagram > colar o ID do pixel > escolher os eventos > Salvar.** Faça no **Básico** e no **Plus** (são os produtos dos checkouts). Nos bumps é opcional.

- **Envio:** escolha **"ambos"** (web e API de conversões). A API pede um **token** gerado no Gerenciador de Eventos da Meta (Configurações > API de Conversões > Gerar token).
- **Eventos:** marque "Visitas na página de pagamento" e "Vendas realizadas". A Central não publica o nome que cada um recebe na Meta (InitiateCheckout, Purchase). **[CONFERIR NO PAINEL]** no Test Events, durante a compra teste.
- O mesmo pixel vai na página (ChatGPT/Vercel) para o PageView e o ViewContent.

## 6. Compra teste (antes do 1º anúncio)
1. Abra a página com `?utm_source=teste`, clique no Plus e chegue ao checkout.
2. Confira:
   - o preço é **19,90 € com IVA incluído**;
   - os 3 bumps aparecem **desmarcados**;
   - aparecem **Multibanco** e **MB Way**.
3. **Compra 1 · Multibanco + 1 bump:** confirme que a referência é gerada e que o bump entra (a Central não diz se o Multibanco vale no bump).
4. **Compra 2 · MB Way, sem bump:** confirme que o acesso só é liberado depois da confirmação no telemóvel.
5. Em cada compra, confira:
   - o e-mail de acesso chega;
   - a área de membros abre os PDFs e descarrega o .zip;
   - a versão interativa abre no telemóvel;
   - no Test Events da Meta aparece a venda **uma vez**.
6. Peça o reembolso em https://refund.hotmart.com (número da transação + código no e-mail) e confira o prazo de estorno: Multibanco até 15 dias úteis, MB Way até 7.

## 7. Dinheiro e impostos (para saber antes)
- **Receber em euro** só acontece quando o país da sua conta, a moeda da oferta e o país do comprador usam o euro. Se a sua conta é do Brasil, a venda é convertida em dólar antes das taxas.
- **IVA:** a Hotmart calcula, recolhe e remete o imposto nos produtos que ela classifica como "ESS". Nos outros, a responsabilidade é do produtor. A Central não diz se um eBook entra em "ESS". **[CONFERIR]** com o suporte da Hotmart ou com o seu contabilista.

## Fontes (Central de Ajuda Hotmart, via suportehotmart.zendesk.com)
- Métodos de pagamento e como habilitá-los (MB Way fora do order bump), atualizado em 19/10/2026: https://suportehotmart.zendesk.com/hc/pt-br/articles/25588460435085
- Métodos de pagamento para o comprador (Multibanco: referência com prazo; MB Way: confirmação no telemóvel), 19/10/2026: https://suportehotmart.zendesk.com/hc/pt-br/articles/25648853025037
- Cadastrar produto (moeda, imagem, aba Conteúdo, formatos), 25/11/2026: https://suportehotmart.zendesk.com/hc/pt-br/articles/215828518
- Criar oferta (moeda, conversão), 22/07/2026: https://suportehotmart.zendesk.com/hc/pt-br/articles/215827788
- Spread cambial e receber em euro, 16/11/2026: https://suportehotmart.zendesk.com/hc/pt-br/articles/360025069992
- Order Bump, 25/08/2025: https://suportehotmart.zendesk.com/hc/pt-br/articles/360019967392
- Prazo de garantia (7/15/21/30; mínimo de 15 na Europa), 14/01/2026: https://suportehotmart.zendesk.com/hc/pt-br/articles/360034552751
- Reembolso pelo comprador, 20/08/2025: https://suportehotmart.zendesk.com/hc/pt-br/articles/360061973392 · prazos de estorno em Portugal, 16/10/2025: https://suportehotmart.zendesk.com/hc/pt-br/articles/4429522581901
- Área de Membros (páginas de conteúdo e formatos dos materiais), 03/09/2026: https://suportehotmart.zendesk.com/hc/pt-br/articles/115005246747
- Pixel da Meta, 23/06/2026: https://suportehotmart.zendesk.com/hc/pt-br/articles/115004826368 · API de Conversões, 14/09/2026: https://suportehotmart.zendesk.com/hc/pt-br/articles/9025315539981
- Impostos e IVA, 27/11/2026: https://suportehotmart.zendesk.com/hc/pt-br/articles/360051146712 e https://suportehotmart.zendesk.com/hc/pt-br/articles/4423635238413
