# Handoff

## Estado (2026-12-05)
Fundação, dados (D-1), interface com dados de exemplo (I-1) e agendador de notificações (D-2) prontos em código, com `npm run check` verde (lint, prettier, tsc, 92 testes Jest). Em andamento: I-2 (interface ligada ao banco, agente Prisma). Nada testado no iPhone. Nenhum build válido executado.

## Time (Maestri)
Maestro (este agente) orquestra. Recrutas: Alicerce (role "Dados v0.1": src/domain, src/data, src/platform) e Prisma (role "Interface v0.1": app/, src/ui). Tarefas em `execution/tasks/`. Território exclusivo por agente; dependência nova só com o Maestro.

## Maior risco
Rota A do T-0004 (EAS `withoutCredentials` gerando .ipa sem assinatura para o Sideloadly) não validada. Build de teste foi cancelado a pedido do usuário: só buildar com app utilizável. Se a rota A falhar, rota B (GitHub Actions macOS, repo público já existe: github.com/matthsx/personal-life-os).

## Pendências técnicas
- Confirmar no aparelho: SQLCipher + Keychain, `crypto.randomUUID`/`getRandomValues` no Hermes, `Intl.DateTimeFormat` com timeZone, entitlement `aps-environment` removido do .ipa, permissão de notificação (falta pedir na UI).
- Usuário precisa instalar Sideloadly, iTunes e iCloud (INSTALLATION_WINDOWS.md) e ativar Modo de Desenvolvedor no iPhone.
- Preview web da UI: `npx expo start --web` (portal "Interface ao vivo").

## Próximo
Concluir I-2, revisar, montar um único build com tudo, pedir instalação do Sideloadly, testar no iPhone com os critérios de execution/ACCEPTANCE_CRITERIA_V0_1.md.

## Não fazer
Fora da v0.1; Google; servidor; inventar resultados; gastar build sem app utilizável.
