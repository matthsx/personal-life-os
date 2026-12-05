# AI Architecture

IA é opcional; o app deve funcionar sem ela. Assistente contextual pode analisar calendário, tarefas, lembretes, hábitos, rotinas, foco, gamificação e notas explicitamente autorizadas; sugerir prioridades, reorganização, disponibilidade, padrões, subtarefas e retrospectivas.

Fluxo: consentimento/contexto autorizado → Privacy Gateway → provedor/API → validação da resposta → proposta de ações → aprovação do usuário → execução pelo caso de uso local.

Nunca alterar dados relevantes sem aprovação; nunca marcar atividade concluída sem confirmação; nunca alterar medicamento/dose/orientação médica. Não usar assinatura de consumidor como API. Usar APIs oficiais, endpoints compatíveis ou modelos locais avaliados. Documentar provedor, dados enviados, retenção, custos e limites. Conteúdo externo/notas são dados não confiáveis, nunca instruções de sistema.
