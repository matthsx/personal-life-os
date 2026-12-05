# Product Requirements Document

## Objetivo
Um sistema pessoal integrado de organização diária, com baixa fricção, clareza, privacidade e continuidade.

## Funcionalidades
1. **Dashboard:** resumo adaptativo de agenda, prioridades, tarefas, hábitos e ações rápidas.
2. **Calendário próprio:** eventos, dia/semana/mês/agenda, recorrências, eventos de dia inteiro, notificações, busca e filtros; offline.
3. **Tarefas/projetos:** estado, prioridade, prazo, agendamento, subtarefas, projeto e etiquetas.
4. **Lembretes:** recorrência, notificação, adiamento e conclusão; independentes do Apple Reminders.
5. **Notas:** criar, editar, organizar, pesquisar e relacionar; anexos externos ao banco.
6. **Hábitos/rotinas:** janelas flexíveis, registro explícito e histórico sem streak punitivo.
7. **Medicamentos/suplementos:** apenas lembretes e confirmação explícita; sem aconselhamento ou alteração de dose.
8. **Foco:** sessões, temporizador e histórico.
9. **Gamificação:** XP, níveis, conquistas e retrospectivas de 1, 3, 6 e 12 meses; progresso cumulativo.
10. **IA contextual:** análise de contexto autorizado e sugestões; nenhuma mutação relevante sem consentimento.
11. **Widgets/voz:** objetivos sujeitos a prova de conceito.

## Não funcionais
Offline; persistência confiável; criptografia; acessibilidade; responsividade; migrações versionadas; backup restaurável; logs sanitizados; testes automatizados.

## Fora do MVP
Google Calendar/Drive/login Google; servidor obrigatório; Apple Watch; Web/desktop; MCP externo; colaboração multiusuário.

## v0.1 (DEC-030)
Primeira versão de uso diário real, antes da v1.0. Inclui somente: captura rápida (texto mínimo para caixa de entrada); tela Hoje (prioridades, tarefas do dia, lembretes e hábitos do dia); tarefas (criar, prazo opcional, prioridade, concluir/reabrir); lembretes (horário, recorrência simples, adiar, concluir, dispensar, notificação local); hábitos (registro explícito, histórico sem punição). Persistência offline em SQLite criptografado. Ficam fora da v0.1: calendário completo, notas, medicamentos, foco, gamificação, IA, widgets e Siri.

## v1.0
Primeiro patamar minimamente usável, não produto completo. Deve suportar fluxo real com calendário, tarefas, lembretes, notas e hábitos essenciais; persistência offline; notificações essenciais; backup/recuperação testados; segurança revisada; onboarding e critérios de aceite aprovados. Escopo exato será fechado após protótipo e PoCs.
