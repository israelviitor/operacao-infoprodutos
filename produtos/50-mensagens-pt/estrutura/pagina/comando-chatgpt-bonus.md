# Comando para o ChatGPT · trocar os bônus do Plus de 15 para 6

> Estrutura, 2026-12-05 (versão 2: bônus 4 a 6 mostram quantas aulas curtas trazem, aprovada pelo dono). Para o dono colar no ChatGPT que publicou https://mensagenssecretas.vercel.app (regra de `regras/paginas.md`).
> Textos em PT-PT feitos com o processo da Tradução: 2 tradutores, versão final, volta para o português e comitê (`traducao/pt-PT/bonus-plus-6.md`). Por que cada bônus ficou: `estrutura/bonus-plus-6.md`.

---

## ===== INÍCIO DO COMANDO =====

Na página https://mensagenssecretas.vercel.app, troca os bónus do Pacote Plus de 15 para 6. Usa os textos abaixo **exatamente como estão**, sem reescrever, e **não mexas em mais nada da página**. São 4 sítios: a secção de bónus, o card do Pacote Plus, o card do Pacote Básico e 2 respostas da FAQ.

### 1. Secção de bónus
- Título: troca "15 Bónus GRÁTIS" por **6 Bónus GRÁTIS**. O sobretítulo "Exclusivo no Pacote Plus" fica igual.
- Apaga os 14 cards atuais (os 4 guias e as Aulas 1 a 10), o texto "Desliza para o lado para ver as 10 aulas" e o aviso "⚠️ Estes bónus só estarão disponíveis até" (com o `<time id="bonus-date">`).
- Apaga também o `<script>` do fim da página que preenche `bonus-date` (a função `refreshBonusDate` e o `setInterval`). Sem o aviso, esse script dá erro.
- Mantém o `id="bonus"` da secção (o botão de "O que vais receber" aponta para `#bonus`).
- No lugar dos 14, põe estes 6 cards **com o mesmo layout dos 4 guias atuais** (imagem à esquerda, nome, frase e selo **GRÁTIS**), **um card por linha**, sem carrossel. Os bónus 4, 5 e 6 usam a mesma imagem dos guias.

1. **Guia de Emergência das Mensagens**
   O que enviar em cada situação: quando ele desaparece, demora a responder ou não sabes o que fazer.
2. **A Fórmula do Controlo Emocional**
   Como conter a vontade de enviar mais uma mensagem e deixar que ele venha até ti.
3. **Desvendar a Concorrência**
   Como continuares a ser a escolha dele mesmo quando há outras mulheres por perto.
4. **Começa por Aqui: a Primeira Mensagem (5 aulas curtas)**
   Que mensagem enviar primeiro, a hora certa de a enviar e como adaptá-la à tua maneira de falar, sem o erro que estraga qualquer mensagem.
5. **Ele Deixou-te no Visto (3 aulas curtas)**
   O que fazer quando ele te deixa no visto ou responde de forma seca e, quando ele voltar a responder bem, como manter a conversa sem correres atrás dele.
6. **Já Enviei Mensagens a Mais: Estraguei Tudo? (2 aulas curtas)**
   Como recomeçar depois de teres insistido demasiado e o erro que faz com que ele se esqueça de ti depressa.

### 2. Card do Pacote Plus
- Subtítulo: troca "50 mensagens + 15 bónus exclusivos" por **50 mensagens + 6 bónus exclusivos**.
- A lista do card fica exatamente assim, um item por linha, nesta ordem (preço, botão e selos não mudam):
  - 50 Mensagens Prontas
  - Guia de Emergência das Mensagens
  - Recebe no teu e-mail
  - Opção de receber pelo WhatsApp
  - Material fácil de usar - COPIAR E COLAR
  - Serve para amigos coloridos, relações casuais, namoros ou casamentos
  - Aumenta a tua confiança
  - A Fórmula do Controlo Emocional
  - Desvendar a Concorrência
  - Começa por Aqui: a Primeira Mensagem (5 aulas curtas)
  - Ele Deixou-te no Visto (3 aulas curtas)
  - Já Enviei Mensagens a Mais: Estraguei Tudo? (2 aulas curtas)
  - Acesso imediato

### 3. Card do Pacote Básico
A lista fica exatamente assim, um item por linha, nesta ordem (os itens não incluídos mantêm o visual que já têm):
- 50 Mensagens Prontas
- Guia de Emergência das Mensagens (não incluído)
- Recebe no teu e-mail
- Opção de receber pelo WhatsApp
- Material fácil de usar - COPIAR E COLAR
- Serve para amigos coloridos, relações casuais, namoros ou casamentos
- Aumenta a tua confiança
- A Fórmula do Controlo Emocional (não incluído)
- Desvendar a Concorrência (não incluído)
- Começa por Aqui: a Primeira Mensagem (5 aulas curtas) (não incluído)
- Ele Deixou-te no Visto (3 aulas curtas) (não incluído)
- Já Enviei Mensagens a Mais: Estraguei Tudo? (2 aulas curtas) (não incluído)
- Acesso imediato

### 4. FAQ (troca só as respostas; as perguntas ficam iguais)
- **Posso adaptar as mensagens à minha maneira de falar?**
  Sim. Usa os exemplos como ponto de partida e ajusta o vocabulário à tua maneira de falar. O bónus "Começa por Aqui: a Primeira Mensagem", do Pacote Plus, mostra como fazer essa adaptação.
- **E se ele não responder nem com as mensagens?**
  O bónus "Ele Deixou-te no Visto", do Pacote Plus, mostra o que fazer com mensagens sem resposta e respostas frias. Se o silêncio continuar, dá-lhe espaço e evita insistir.

### 5. Conferência antes de publicar (mostra-me o resultado)
Procura na página inteira e confirma que aparecem **0 vezes**: "Aula 1" a "Aula 10", "10 aulas", "Linguagem Corporal", "15 bónus", "15 Bónus", "disponíveis até" e "bonus-date" (no código). Abre a página e confirma que a consola não mostra erros. Confirma também que "6 bónus" aparece no título da secção e no card do Plus, e que os 6 nomes estão iguais nos cards, no Plus, no Básico e na FAQ (na FAQ, sem a contagem de aulas).

Depois publica e envia-me o link.

## ===== FIM DO COMANDO =====
