# Error and Feedback Management

Mensagens ao usuário explicam problema e ação possível sem expor detalhes técnicos. Erros técnicos têm IDs estáveis (ex.: ERR-CALENDAR-001). Logs sanitizados, sem conteúdo de notas/eventos, nomes, tokens ou dados sensíveis. Diferenciar validação, permissão negada, armazenamento indisponível, falha recuperável e falha inesperada. Não engolir exceções. Falhas de backup/restore são críticas.
