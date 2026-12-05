# UX Specification

## Princípios TDAH
Uma ação principal por tela; captura rápida; poucas decisões simultâneas; progressive disclosure; formulários progressivos; alvos de toque confortáveis; feedback imediato; estados vazios orientadores; desfazer quando possível; evitar listas intermináveis; personalização gradual; não punir atrasos; não presumir que atividade não ocorreu por falta de confirmação.

## Dashboard
Adaptar hierarquia por horário, contexto e atividades, preservando navegação previsível e acesso aos recursos essenciais. Não mudar controles de lugar arbitrariamente.

## Notificações
Sistema adaptativo único inicialmente. Considerar horário silencioso, pausa, férias e redução de frequência. Diferenciar app não aberto, app aberto sem conclusão e atividade sem confirmação. Evitar bombardear ou gerar culpa.

Limite do iOS (DEC-026): o sistema mantém cerca de 64 notificações locais pendentes por app. Usar agendador com janela rolante que agenda só as próximas ocorrências por prioridade e repõe as seguintes ao abrir o app e após cada disparo/ação. Testar com muitos lembretes recorrentes.

Medicamentos (DEC-027): notificação comum; respeita o modo Foco (entregue silenciosamente). Sem Critical Alerts nem entitlements especiais. Informar ao usuário que o app não substitui outros meios de lembrete.

## Linguagem e acessibilidade
Clara, curta, não infantilizada. Contraste, tipografia legível, Dynamic Type quando possível, VoiceOver, estados não dependentes apenas de cor, áreas de toque adequadas e suporte a redução de movimento.
