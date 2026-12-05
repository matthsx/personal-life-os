# Arquitetura reformulada — Swift/SwiftUI + xtool (DEC-036, DEC-037)

Status: PROPOSTA APROVADA CONDICIONADA À PoC (T-0010). Até a PoC passar, o app React Native (tag `rn-prototype-v0.1`) é a linha de segurança. Nada abaixo foi testado.

## Produto (inalterado)
App de organização para TDAH, só iPhone, offline-first, sem servidor, sem conta, sem Google. v0.1 (DEC-030): captura rápida, Hoje, tarefas, lembretes, hábitos. Sem backup na v0.1 (DEC-033). Critérios: execution/ACCEPTANCE_CRITERIA_V0_1.md (continuam valendo; G5/G6 e S1 adaptados a SwiftUI/Keychain). Design: design/hoje-v0.1.figcraft, tema claro roxo/lavanda (DEC-035).

## O que muda
| Área | Antes (React Native) | Agora (proposta) |
|---|---|---|
| Linguagem/UI | TypeScript, Expo Router | Swift 6, SwiftUI |
| Build | GitHub Actions macOS + xcodebuild | xtool (SwiftPM) no WSL; Xcode.xip fornecido pelo usuário |
| Instalação | Sideloadly | xtool install (Sideloadly = plano B) |
| Execução no iPhone | dev build + Metro no PC (DEC-032) | app standalone, sem PC ligado |
| Banco | expo-sqlite + SQLCipher | SQLite com SQLCipher via SwiftPM (a validar na PoC; alternativa: GRDB) |
| Chave | expo-secure-store | Keychain (Security.framework) |
| Notificações | expo-notifications | UserNotifications (locais) |
| Testes | Jest | swift test (domínio no WSL) + testes no aparelho |
| CI | GitHub Actions (lint/tsc/jest) | GitHub Actions Linux com swift test |

## Camadas (inalteradas em espírito)
Package SwiftPM com alvos: `Domain` (puro, sem UIKit/SwiftUI), `Data` (repositórios, migrações, SQLite), `Platform` (Keychain, notificações, aleatoriedade), `App` (SwiftUI). Domínio testável no Linux. UI nunca fala com SQL.

## O que se reaproveita do protótipo
- Esquema SQL e migração 1 (src/data/migrations/001_initial) e regras de validação.
- Lógica do agendador: janela de 60 notificações, ordenação, recorrência, fuso/DST (src/domain/recurrence.ts, notificationPlan.ts, zonedTime.ts) e seus casos de teste, portados para Swift.
- Os 102 testes viram a especificação dos testes Swift.
- Design, tokens de cor, textos sem culpa.
- Decisões: T2 (concluída sai da Hoje), permissão de notificação calma, desfazer exclusão.

## Riscos (todos a provar na PoC)
1. xtool aceitar Apple ID grátis e instalar .ipa/app no iPhone 12 com iOS 27.
2. Compilar SwiftUI com o SDK do Xcode.xip e rodar no iOS 27.
3. SQLCipher via SwiftPM (ou alternativa) funcionando com a chave no Keychain.
4. A chave no Keychain sobreviver à reinstalação a cada 7 dias (T-0005).
5. xtool é mantido por uma pessoa; plano B = Sideloadly + build Xcode em nuvem (GitHub Actions) com projeto Swift.
6. Sem simulador nem preview: validação visual só no aparelho.

## Plano (fases)
- Fase 0 (agora): T-0010 PoC xtool (Hello SwiftUI → instalar no iPhone), T-0011 PoC dados (SQLite+Keychain), T-0012 PoC notificação local. Portão: aprovação do Maestro com evidência real.
- Fase 1: fundação Swift (Package, swift test, CI Linux), portar Domain e Data.
- Fase 2: telas v0.1 em SwiftUI conforme o design.
- Fase 3: uso real da v0.1 no iPhone; depois o ROADMAP segue (calendário, notas, etc.).

## Respostas do usuário (2026-12-05)
- Baixa o Xcode.xip pelo site de desenvolvedores da Apple. Versão indicada pela documentação do xtool: Xcode 27.1 (fonte: Installation-Linux.md do xtool; issues indicam que 27.2 também funcionou). Confirmar na página de download.
- Mantém Apple ID grátis: reinstalar a cada 7 dias com o PC e o cabo; sem push, App Groups, widgets ou Siri.
- Código React será descartado depois que a PoC passar (fica só na tag `rn-prototype-v0.1`).

## Ponto de atenção
Issue aberta no xtool (#456): apps compilados no Linux com o SDK do iOS 27.1 podem rodar em modo de compatibilidade (sem Liquid Glass). Verificar na PoC; não bloqueia a v0.1, que usa o tema próprio.

## Preparação da PoC (T-0010)
Usuário: `wsl --install -d Ubuntu`; baixar Xcode 27.1 .xip; `winget install usbipd`; iPhone com cabo. Maestro: instalar Swift 6.4 e xtool no Ubuntu, `xtool setup`, criar app SwiftUI "Olá", instalar.
