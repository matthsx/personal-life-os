# Database Architecture

SQLite local como direção inicial, com repositories/DAL. PostgreSQL não será embutido no iPhone; pode ser avaliado em backend futuro.

Requisitos: UUIDs; migrações versionadas e testadas; transações; integridade referencial; índices baseados em consultas; dados importantes não apagados por ausência de rede; arquivos grandes fora do banco; metadados e referências no SQLite; política explícita de arquivamento e retenção.

Avaliar SQLCipher ou alternativa madura compatível com runtime. Não criar criptografia caseira. Chaves no iOS Keychain. Backup criptografado, versionado e restaurável.

Chave de recuperação controlada pelo usuário, inicialmente exportada em TXT legível. Proteger o arquivo, não armazenar cópias em logs/analytics e orientar que qualquer pessoa com acesso pode comprometer a recuperação. Não deixar em pasta pública/sincronizada sem consentimento. Testar restauração.
