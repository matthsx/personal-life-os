# Sync Architecture

MVP sem sincronização externa. Banco local é fonte operacional; app não exige conta nem servidor.

Preparação futura: UUIDs estáveis, repositórios que escondam detalhes SQLite, migrações e estratégia de conflitos/tombstones somente quando sync real for aprovado.

Google Calendar, Drive e login Google adiados. Não incluir SDKs, OAuth, escopos ou jobs de sync. Backend remoto opcional futuro, sem tornar o app inutilizável offline. Não assumir fornecedor antes de análise.
