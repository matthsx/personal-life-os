# Critérios de aceite v0.1 — APROVADO pelo usuário em 2026-12-05 (T-0009)

Escopo (DEC-030): captura rápida, tela Hoje, tarefas, lembretes, hábitos. Persistência em SQLite criptografado. Sem backup (DEC-033).

## Gerais (todo incremento)
- G1 Lint, formatação e type-check sem erros; testes unitários do incremento passando e registrados com saída real.
- G2 Dados persistem após fechar e reabrir o app (e após reinício do iPhone).
- G3 Tudo funciona em modo avião (offline).
- G4 Nenhum texto do usuário em logs; sem segredo no repositório (público).
- G5 Interface em português; toques com alvo mínimo de 44 pt; sem animação obrigatória longa.
- G6 Mensagens de erro claras e sem culpa.

## Captura rápida
- C1 Da abertura do app até o texto salvo em no máximo 2 toques.
- C2 Item vazio não é salvo; item salvo vai para a caixa de entrada com data/hora de criação.
- C3 Captura funciona sem preencher mais nada (sem prazo, sem prioridade).

## Tarefas
- T1 Criar, editar, excluir; prazo opcional; prioridade (3 níveis).
- T2 Concluir e reabrir; tarefa concluída sai da lista de Hoje sem ser apagada.
- T3 Converter item da caixa de entrada em tarefa.

## Lembretes
- L1 Criar com horário; recorrência simples (diária, semanal, dias da semana).
- L2 Notificação local dispara no horário (testada no iPhone real).
- L3 Adiar, concluir e dispensar a partir do app.
- L4 Agendador com janela rolante nunca ultrapassa 64 notificações pendentes (teste automatizado com mais de 64 lembretes) (DEC-026).
- L5 Reabrir o app reagenda a janela sem duplicar notificações.

## Hábitos
- H1 Criar hábito com frequência flexível; registrar de forma explícita.
- H2 Histórico mostra o que foi feito; dia sem registro nunca aparece como falha, sem streak punitivo (DEC-013).

## Tela Hoje
- D1 Mostra prioridades, tarefas do dia, lembretes e hábitos do dia, com estado vazio amigável.
- D2 Atualiza imediatamente após criar/concluir itens.

## Dados e segurança
- S1 Banco SQLite criptografado (SQLCipher); chave no Keychain; migração versionada testada.
- S2 Verificar que a chave sobrevive à reinstalação do Sideloadly (T-0005) antes de guardar dados reais.

## Pronto para uso real
- U1 Uma semana de uso diário no iPhone sem perda de dados e sem bug P0/P1 aberto.
