# Contexto consolidado (estado em 2026-12-07)

Resumo único de tudo que foi decidido e feito até agora. Fontes detalhadas: `DECISIONS.md`, `EXECUTION_LOG.md`, `PROJECT_STATE.md`, `HANDOFF.md`, `docs/ARCHITECTURE_SWIFT.md`, `docs/XTOOL_WORKFLOW.md`. Nada aqui declara teste aprovado sem execução.

## 1. Produto e regras
- App de organização para TDAH. Só iPhone (teste: iPhone 12, iOS 27). Offline-first, sem servidor, sem conta, sem Google.
- v0.1 (DEC-030): captura rápida, tela Hoje, tarefas, lembretes, hábitos. Sem backup na v0.1 (DEC-033).
- Desenvolvimento no Windows 11 sem Mac. Apple ID grátis: reinstalar a cada 7 dias com PC e cabo (DEC-031).
- Papéis: Matheus (usuário) decide produto; Claude é Maestro/orquestrador e decide sozinho o que for técnico. Agentes: Alicerce (dados) e Prisma (interface), hoje parados.
- Preferências: links abertos no portal "Navegador" do Maestri; builds na nuvem só para app usável; tudo registrado nos docs e na nota "personal-life-os-status-202".

## 2. Linha do tempo
1. Documentação inicial, critérios de aceite v0.1 (`execution/ACCEPTANCE_CRITERIA_V0_1.md`), stack React Native/Expo SDK 58 (DEC-034).
2. Design no FigCraft: 10 telas em `design/hoje-v0.1.figcraft`, tema claro roxo/lavanda (DEC-035). Imagens de referência só locais (gitignored).
3. Protótipo React Native completo em código: 18 suítes / 102 testes, CI verde. Preservado na tag Git `rn-prototype-v0.1`. Nunca foi aberto no iPhone.
4. Build: rota A (EAS) falhou em "Prepare credentials" (exige credenciais). Rota B (GitHub Actions macos-26, `xcodebuild` sem assinatura) gerou .ipa sem assinatura; plugin `plugins/with-no-push.js` (primeiro em app.json) remove `aps-environment`.
5. Mudança de rumo: xtool no lugar do Sideloadly (DEC-036) e migração para Swift/SwiftUI, condicionada a PoC (DEC-037). Arquitetura nova em `docs/ARCHITECTURE_SWIFT.md`.
6. PoC xtool (T-0010) CONCLUÍDA: WSL2 Ubuntu 26.04, Swift 6.4.3, xtool 1.24.0, SDK iPhoneOS27.1 extraído do Xcode 27.1.xip, login Apple ID (válido até 05/12/2027), app "Hello, world" compilado, assinado com Apple ID grátis e aberto no iPhone 12 (confirmado pelo usuário).
7. PoC de dados e notificação (T-0011/T-0012): `poc-swift/LifeOSPoc` (SQLCipher via `sqlcipher/SQLCipher.swift`, chave de 32 bytes no Keychain, teste de cabeçalho cifrado e de chave errada, notificação local em 10 s). Compilada e instalada no iPhone. **Resultado ainda não validado**: depende do usuário abrir o app e tocar nos dois botões.

## 3. Decisões vigentes (ver DECISIONS.md)
DEC-030 escopo v0.1 · DEC-031 Apple ID grátis · DEC-033 sem backup · DEC-034 stack RN (em vias de ser substituída) · DEC-035 tema · DEC-036 xtool instala · DEC-037 migrar para Swift (condicionada às PoCs T-0010..T-0012; T-0010 passou, T-0011/0012 aguardam teste no aparelho). DEC-032 (Metro) deixa de valer se DEC-037 for confirmada.

## 4. Lições técnicas (não repetir erros)
- Conexão iPhone↔WSL: usar a ponte do Apple Mobile Device Service (porta 27015, `USBMUXD_SOCKET_ADDRESS=172.20.240.1:27015`; IP pode mudar). NÃO deixar `usbipd attach` ativo: prende o iPhone e esconde do serviço iTunes (causou travamentos).
- Login xtool: `xtool auth login -m password`; código 2FA pode demorar/atrasar; não repetir tentativas em sequência.
- `maestri ask` envia Enter automático: não usar para comandos interativos.
- Memória: WSL com 5 GB (`.wslconfig`), PC com 7,8 GB; processos em segundo plano foram encerrados por falta de RAM. Rodar uma compilação por vez.
- Git Bash/WSL: usar `MSYS_NO_PATHCONV=1`, caminhos literais (`/home/dev/...`) e scripts em `~/` do Ubuntu (`~/run-dev.sh`, `~/build-poc.sh`).
- SQLCipher no Swift: o módulo C não expõe `sqlite3_key`; ligado com `@_silgen_name("sqlite3_key")` em `EncryptedDatabase.swift`.
- `xtool dev build` não aceita `-j`.

## 5. Pendências, em ordem
1. Usuário valida a PoC no iPhone (roteiro enviado no chat): banco+Keychain (chave nova/existente, cabeçalho cifrado, chave errada recusada) e notificação em 10 s. Se passar, DEC-037 é confirmada.
2. Testar que a chave do Keychain sobrevive à reinstalação semanal (T-0005).
3. Revisar PRD/ROADMAP/TEST_STRATEGY/TECHNICAL_ARCHITECTURE para Swift (T-0013).
4. Migrar: pacote Swift Domain/Data/Platform/App, portar domínio, agendador (janela ≤ 60, DEC-026) e testes; telas SwiftUI a partir do design; depois descartar o código React (fica na tag).
5. Dar novos papéis/tarefas Swift aos agentes Alicerce e Prisma.
6. Riscos abertos: xtool issue #456 (app compilado no Linux pode rodar em modo de compatibilidade no iOS 27.1, sem Liquid Glass); reinstalação a cada 7 dias; PC com pouca RAM.

## 6. Mapa de arquivos
Raiz: `CLAUDE.md`, `AGENT_INDEX.md`, `PROJECT_STATE.md`, `HANDOFF.md`, `DECISIONS.md`, `EXECUTION_LOG.md`, `INSTALLATION_WINDOWS.md`, este arquivo. `docs/`: arquitetura, UX, segurança, `ARCHITECTURE_SWIFT.md`, `XTOOL_WORKFLOW.md`. `execution/`: tarefas e critérios. `design/`: FigCraft. `poc-swift/LifeOSPoc/`: PoC Swift. Código RN (`app/`, `src/`) ainda na árvore até a migração.
Fora do repo: `C:\Users\Matheus\xtool-setup\Xcode_27.1.xip`; `%USERPROFILE%\.wslconfig`; no Ubuntu `~/poc/*`, `~/run-dev.sh`, `~/build-poc.sh`.
