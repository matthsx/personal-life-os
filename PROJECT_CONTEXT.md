# Project Context

Personal Life OS centraliza organização cotidiana numa experiência simples e adaptada a pessoas com TDAH. Primeiro uso pessoal, com potencial comercial futuro.

Módulos idealizados: dashboard adaptativo; calendário próprio; tarefas/projetos; lembretes; notas; hábitos/rotinas; lembretes de medicamentos e suplementos; foco; gamificação; retrospectivas; IA contextual opcional; widgets iOS; voz/Siri; Apple Watch futuramente.

O núcleo deve funcionar sem internet, servidor, assinatura ou integração externa. O calendário é próprio. Google Calendar, Drive e login Google ficam fora do MVP e poderão ser estudados futuramente.

Banco local como fonte operacional; SQLite é a direção recomendada, por meio de DAL/repositories. Servidor remoto opcional e futuro. Arquivos grandes fora do banco, com metadados no SQLite.

IA opcional, com Privacy Gateway obrigatório, minimização/anonimização e dados sensíveis bloqueados por padrão. Ações relevantes exigem aprovação. Não alterar medicamentos nem presumir conclusão de atividades.

Arquitetura preparada conceitualmente para outras plataformas, mas iPhone é prioridade absoluta. Stack candidata React Native/Expo, ainda não aprovada: validar build iOS em nuvem, módulos nativos, widgets, notificações, Keychain, SQLite criptografado e App Intents/Siri antes da decisão.

UX para TDAH: captura rápida, uma ação principal por tela, poucas decisões, progressive disclosure, feedback imediato, desfazer quando possível, sem culpa por atrasos.
