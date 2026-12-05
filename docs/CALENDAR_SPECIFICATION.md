# Calendar Specification

Calendário próprio, nativo e offline. Google Calendar, Drive e login Google estão fora do MVP.

Capacidades previstas: eventos com título, descrição, início/fim, dia inteiro, local opcional, categoria/cor e lembretes; agenda/dia/semana/mês; recorrências e exceções; fuso horário explícito; busca/filtros; relação opcional com tarefa/projeto; notificações locais.

Modelar datas e recorrências sem depender de fornecedor. Não confundir tarefa (ação) com evento (intervalo de tempo), mas permitir relação. Alterações/exclusões transacionais e reversíveis quando viável. Testar recorrência, mudança de fuso, horário de verão, eventos de dia inteiro e notificações.

Integrações Google poderão ser avaliadas posteriormente, com mapeamento de campos e conflitos; não adicionar SDK, OAuth ou telas de login Google ao MVP.
