# Security and Privacy

Criptografia em repouso para banco/anexos; Keychain para chaves; TLS quando houver rede; segredos nunca em código, repositório, analytics ou logs; permissões mínimas; logs sanitizados e separados do conteúdo privado; exportação/backup/exclusão claros; dependências auditadas.

## Recovery key
Usuário controla a chave. Exportação TXT inicialmente. Não registrar chave em logs. Explicar riscos e orientar armazenamento seguro. Testar recuperação. Integração futura com conta Google não faz parte do MVP.

## IA
Privacy Gateway único e protegido: minimizar dados; remover identificadores e detalhes reidentificáveis quando desnecessários; bloquear dados sensíveis por padrão; enviar somente contexto autorizado; informar o que será enviado e para qual provedor; não prometer ausência de retenção sem evidência contratual/técnica.

Antes do lançamento, modelar perda/roubo de dispositivo, backup roubado, vazamento de logs, falhas de autenticação, dependências comprometidas, exportação indevida e prompt injection em conteúdo importado.
