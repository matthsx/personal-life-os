# Approved Decisions

| ID | Decisão | Estado |
|---|---|---|
| DEC-001 | iPhone como prioridade absoluta | Aprovada |
| DEC-002 | MVP funcional e expansão progressiva | Aprovada |
| DEC-003 | Calendário próprio, sem Google no MVP | Aprovada |
| DEC-004 | Google Calendar, Drive e login Google adiados | Aprovada |
| DEC-005 | Offline-first; serviços remotos não são requisito | Aprovada |
| DEC-006 | SQLite local + DAL/repositories como direção | Aprovada como direção |
| DEC-007 | Servidor remoto opcional e futuro | Aprovada |
| DEC-008 | UUIDs, migrações, transações e integridade | Aprovada como direção |
| DEC-009 | Criptografia local, Keychain, anexos protegidos, TLS futuro | Aprovada como requisito |
| DEC-010 | Privacy Gateway único e protegido para IA | Aprovada |
| DEC-011 | IA opcional; mutações relevantes exigem consentimento | Aprovada |
| DEC-012 | Não usar assinatura de consumidor como API de IA | Aprovada |
| DEC-013 | Gamificação cumulativa e não punitiva | Aprovada |
| DEC-014 | Notificações adaptativas únicas inicialmente | Aprovada |
| DEC-015 | Chave de recuperação controlada pelo usuário, exportada em TXT | Aprovada |
| DEC-016 | Arquivo TXT deve ser protegido e acompanhado de orientação | Aprovada |
| DEC-017 | Código limpo desde o primeiro commit; testes contínuos | Aprovada |
| DEC-018 | FigCraft com skills ArtCraft locais (localização a confirmar; ver DEC-029) | Aprovada |
| DEC-019 | VS Code disponível no Windows | Aprovada |
| DEC-020 | Maestri coordena; Claude Code implementa; agentes sob demanda | Aprovada |
| DEC-021 | Preparar separação de domínio, sem desenvolver outras plataformas | Aprovada |
| DEC-022 | Widgets e Siri sujeitos a PoC; Apple Watch futuro | Aprovada |
| DEC-023 | v1.0 por patamar de usabilidade | Aprovada |
| DEC-024 | Imagens originais do usuário são referência primária | Aprovada |
| DEC-025 | Ciclo de teste: Maestri + Claude Code → EAS Build → .ipa → Sideloadly no Windows → iPhone 12 (iOS 27); validar por PoC (T-0004) | Aprovada |
| DEC-026 | Agendador de notificações com janela rolante, respeitando o limite de ~64 notificações locais pendentes do iOS | Aprovada |
| DEC-027 | Medicamentos: notificação comum que respeita o modo Foco (fica silenciada, não é suprimida); sem Critical Alerts e sem pedir entitlements especiais | Aprovada |
| DEC-028 | Chave de recuperação em TXT legível mantida na fase inicial; revisar quando o app estiver maduro | Aprovada (revisão futura) |
| DEC-029 | Manter FigCraft apesar do status alpha. Skills ArtCraft existem localmente; agentes devem localizá-las e, se não encontrarem, avisar o usuário para instalar | Aprovada |
| DEC-030 | v0.1 enxuta antes da v1.0: captura rápida, tela Hoje, tarefas, lembretes e hábitos | Aprovada |
| DEC-031 | Apple ID gratuito (sem Apple Developer Program). O EAS Build não assina app para aparelho com conta grátis; o .ipa precisa ser gerado sem assinatura (build customizado do EAS ou runner macOS na nuvem, a definir na PoC T-0004) e assinado no Sideloadly. Riscos aceitos: reinstalação a cada 7 dias com o PC, limite de 3 apps e 10 App IDs por semana, sem push remoto, App Groups e Siri. Reavaliar se a PoC falhar ou antes de widgets/Siri | Aprovada (risco aceito) |
| DEC-032 | v0.1 usa apenas o development build (`expo-dev-client`) carregando o JS pelo Metro do PC na rede local. Sem build de uso com JS embutido por enquanto: o app só funciona com o PC ligado e na mesma rede. Reavaliar quando a v0.1 estiver estável | Aprovada (risco aceito) |
| DEC-033 | Sem backup/exportação na v0.1. Risco aceito: perda total dos dados se a chave do Keychain se perder (app apagado, troca de Apple ID que assina, falha de reassinatura). Backup entra no escopo da v1.0 | Aprovada (risco aceito) |

| DEC-034 | Stack da v0.1 conforme docs/STACK_PROPOSAL_V0_1.md (Expo SDK 58, TypeScript, expo-router, expo-sqlite SQLCipher, expo-secure-store, repositories próprios, expo-notifications locais, Jest/ESLint/CI). Sujeita à PoC de build (T-0004, em espera) | Aprovada em 2026-12-05 |

| DEC-035 | Tema visual da v0.1: claro, roxo e lavanda (referências 1-3), com elementos da referência 4 (navegação flutuante com botão central lima, Quick Capture). Tema escuro verde-oliva não adotado agora | Aprovada em 2026-12-05 |

| DEC-036 | A etapa de assinar e instalar o .ipa no iPhone passa a ser feita com xtool (via WSL) em vez do Sideloadly, por escolha do usuário. A compilação continua no GitHub Actions (xtool não compila React Native). Sideloadly fica como plano B. Pontos NÃO confirmados: xtool aceitar Apple ID grátis, sintaxe de `xtool install` com .ipa pronto, necessidade de Xcode.xip só para instalar. Substitui o trecho de Sideloadly da DEC-025/031 | Aprovada pelo usuário em 2026-12-05 (validar por PoC) |

| DEC-037 | Migrar o app de React Native/Expo para Swift/SwiftUI nativo, compilado e instalado com xtool (DEC-036). Condição: só abandonar o código React depois que uma PoC com xtool provar, no iPhone 12, (a) instalação com Apple ID grátis, (b) SwiftUI, (c) SQLite criptografado + Keychain, (d) notificação local. Até lá o código React fica preservado na tag `rn-prototype-v0.1`. Impacto: reescrever UI e adaptadores; domínio, schema SQL, critérios de aceite e design são reaproveitados; DEC-006/032 (Metro) deixam de valer se aprovada; ROADMAP e STACK_PROPOSAL precisam de revisão | Proposta pelo usuário em 2026-12-05; aprovada condicionada à PoC |

Alterações exigem proposta, justificativa, impacto, alternativas e aprovação explícita do usuário. Manter histórico.
