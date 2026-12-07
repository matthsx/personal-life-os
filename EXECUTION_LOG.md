# Execution Log

## 2026-12-05 — Pacote inicial
- Consolidada especificação do Personal Life OS.
- Definido calendário próprio; integrações Google adiadas.
- Definidos iPhone, offline-first, segurança, padrões de código e testes.
- Nenhuma implementação realizada.
- Nenhum teste técnico executado.
- Próximo passo: inventário local e provas de conceito.

## 2026-12-05 — Revisão com o usuário (Claude)
- Revisada toda a documentação; registradas DEC-025 a DEC-030.
- Criados CLAUDE.md, START_MAESTRI.md, .gitignore e assets/design-references/.
- Escopo reduzido para v0.1; ciclo de teste com Sideloadly definido.
- Nenhuma implementação nem teste técnico executado.

## 2026-12-05 — Análise de viabilidade (Claude Code Desktop)
- Lida toda a documentação. Verificada a máquina com comandos reais:
  - `git --version` → 2.56.1.windows.1; `node --version` → v26.13.1; `npm --version` → 11.20.0; `code --version` → 1.149.0; `claude --version` → 2.1.335.
  - Não encontrados no PATH: pnpm, yarn, eas.
  - Maestri instalado em `%LOCALAPPDATA%\Programs\Maestri`.
  - ArtCraft: Launcher em `%LOCALAPPDATA%\Programs\ArtCraft\Launcher`; `C:\Program Files\ArtCraft` contém PhotoCraft e VectorCraft. FigCraft app não encontrado.
  - Skills ArtCraft (incl. figcraft) em `C:\Users\Matheus\.claude\skills\`.
  - Sideloadly, iTunes e iCloud não encontrados.
  - `assets/design-references/` só tem LEIA-ME.md (imagens pendentes).
- Pesquisa: documentação do Expo indica que build para aparelho no EAS exige conta paga do Apple Developer; Apple ID grátis só tem assinatura de desenvolvimento.
- Decisões do usuário registradas: DEC-031 (Apple ID grátis), DEC-032 (só development build na v0.1), DEC-033 (sem backup na v0.1), todas com risco aceito.
- Corrigidas inconsistências: PoCs de widgets/Siri retiradas da fase 0 (HANDOFF, DEVELOPMENT_PLAN, ROADMAP); criada T-0009 (critérios de aceite da v0.1); `npx eas-cli` trocado por `npx --no-install`.
- START_MAESTRI.md reescrito com as novas decisões. Nenhum código, build ou instalação feita.

## 2026-12-05 — FigCraft bridge, imagens e guia do Sideloadly (Claude Code Desktop)
- FigCraft encontrado em `C:\Program Files\ArtCraft\FigCraft`: `figcraft-cli --version` → 0.19.0; `figcraft --version` → 0.19.0 (929ccc1e).
- Criados `.mcp.json` (servidores `figcraft-app` com `mcp --attach 7979 --timeout 120` e `figcraft-headless` com `mcp --headless` e pastas restritas), `tools/start-figcraft.ps1` e pasta `design/`.
- Teste headless: handshake MCP OK, 24 ferramentas listadas.
- Teste bridge: `tools/start-figcraft.ps1` abriu o app; porta 127.0.0.1:7979 em escuta; `mcp --attach 7979` respondeu `inspect_ui` e `inspect_document` (documento "Untitled"). Não testado de dentro do Maestri.
- Imagens de referência (3 capturas de outro app, gestão jurídica) analisadas; tabela preenchida em `assets/design-references/LEIA-ME.md`. Contêm nomes de clientes: não publicar.
- Guia de instalação de Sideloadly, iTunes e iCloud (links da página oficial do Sideloadly) adicionado a INSTALLATION_WINDOWS.md. Nada instalado.

## 2026-12-05 — Retomada pelo Claude Code via Maestri (T-0001 parcial, T-0004 pesquisa)
- Comandos: `code --version` → 1.149.0; `claude --version` → 2.1.337; `git --version` → 2.56.1; `node --version` → v26.13.1; `npx --no-install eas-cli --version` → falhou (eas-cli não instalado, como esperado).
- Pesquisa (web, não validada por build): Expo SDK 58 lançado em 2026-10-15 (RN 0.88, feito para iOS 27). Tabela oficial de referência: Node mínimo 22.13.x; fontes de terceiros dizem que Node 26 também é aceito — NÃO confirmado na doc oficial.
- Rota B (GitHub Actions macOS, `expo prebuild` + `xcodebuild` com CODE_SIGNING_ALLOWED=NO → .ipa) tem vários exemplos públicos. Rota A (EAS gerando .ipa sem assinatura): nenhuma fonte encontrada; não verificada.
- GitHub Actions: repositório público = minutos grátis ilimitados em runners padrão; privado = cota mensal grátis, macOS conta 10x (~200 min no plano Free); valores de 2026 conflitantes, não confirmados.
- Nada instalado, nenhum projeto criado, nenhum build rodado.
- Decisões do usuário (chat): repo GitHub público `personal-life-os`; tentar rota A (EAS) primeiro; instalar gh (feito via winget: 2.106.1).
- Criado `poc/build-pipeline/` (Expo SDK 58.1.1, RN 0.88.1, expo-dev-client, expo-sqlite com SQLCipher, expo-notifications, expo-secure-store). `npx expo-doctor` → 20/20 checks passed (Node v26.13.1). `eas.json` com perfil `dev-unsigned` (developmentClient, withoutCredentials). Build NÃO executado. Remoção do entitlement aps-environment ainda NÃO feita/testada.
- .gitignore: imagens de design-references fora do Git (repo público).
- Repo público criado: https://github.com/matthsx/personal-life-os (commit inicial; identidade git local = usuário GitHub + e-mail noreply). Logins gh e EAS confirmados (`gh auth status`, `eas whoami`).
- Plugin `poc/build-pipeline/plugins/with-no-push.js` remove `aps-environment`. Verificação local impossível no Windows (prebuild iOS pulado); confirmar inspecionando o .ipa do primeiro build. Build ainda NÃO executado.

## 2026-12-05 — T-0009 aprovado, T-0008 proposta, design inicial
- Usuário aprovou critérios v0.1 (execution/ACCEPTANCE_CRITERIA_V0_1.md). Escrita proposta de stack em docs/STACK_PROPOSAL_V0_1.md (aguarda aprovação). Build EAS em espera a pedido do usuário.
- FigCraft (figcraft-headless): criado rascunho v1 da tela Hoje em `design/hoje-v0.1.figcraft` (390x844; card "próxima coisa", tarefas, hábitos, botão de captura). Incompleto: chips de hábito e navegação inferior sem conteúdo, sem componentes, sem tokens. Skill figcraft lida só parcialmente (cabeçalho).
- DEC-034 (stack) aprovada. Tela Hoje v2 no FigCraft: gradiente no card, chips de hábito e navegação com rótulos. Ainda sem componentes/tokens.
- Nova referência visual ref4 (tema escuro verde-lima) registrada em assets/design-references/LEIA-ME.md; direção de tema aguardando o usuário.
- DEC-035 (tema claro roxo/lavanda). FigCraft: Hoje v3 (navegação com botão central lima) e tela Captura rápida v1 no mesmo arquivo design/hoje-v0.1.figcraft. Sem componentes/tokens/ícones ainda.
- FigCraft: telas Tarefas, Lembretes e Hábitos v1 adicionadas ao design/hoje-v0.1.figcraft (5 telas no total). Pendente: Criar/editar tarefa, criar lembrete, criar hábito, estados vazios, componentes, tokens, ícones.
- FigCraft: adicionados formulários (Nova tarefa, Novo lembrete, Novo hábito) e estados vazios (Hoje, Tarefas). Total 10 telas em design/hoje-v0.1.figcraft. Sem ícones reais, sem componentes/tokens, estados vazios sem navegação, sem tela de edição.

## 2026-12-05 — Fundação do código (T-0008 aprovada, DEC-034)
- PoC movido para a raiz (`git mv`), pasta `poc/` removida; app agora é o projeto real: Expo SDK 58.1.1, expo-router, expo-sqlite (SQLCipher), expo-secure-store, expo-notifications, expo-dev-client, date-fns. Bundle ID mudou para `com.personallifeos.app` (nome "Life OS", scheme `lifeos`). `react-dom` e `react-test-renderer` 19.3.0 em devDependencies (exigência de resolução do npm).
- Qualidade: TypeScript estrito + noUncheckedIndexedAccess, ESLint (expo flat + prettier, no-console e no-explicit-any como erro), Prettier, Jest (jest-expo). Scripts: lint, format, format:check, typecheck, test, check.
- Estrutura: `app/` (rotas: Hoje, Tarefas, Lembretes, Hábitos, placeholders), `src/{domain,data,platform,ui}`.
- CI: `.github/workflows/ci.yml` (Node 24, npm ci, npm run check).
- Resultados reais: `npm run check` → lint OK, prettier OK, tsc OK, jest "No tests found" (nenhum teste ainda); `npx expo-doctor` → 20/20.
- Não feito: app não foi aberto no iPhone nem no Metro; nenhum build; entitlement push ainda não confirmado no .ipa.
- CI no GitHub: run 47485107720 → success (36s).
- Time Maestri: recruits "Alicerce" (role "Dados v0.1": src/domain, src/data, src/platform) e "Prisma" (role "Interface v0.1": app/, src/ui). Tarefas D-1 e I-1 enviadas, mas os dois terminais pararam no aviso "2 new MCP servers found" (aprovação de MCP do .mcp.json) — aguardando o usuário confirmar nos terminais; sem resultado de nenhum dos agentes ainda.
- D-1 e I-1 concluídas pelos agentes e revisadas pelo Maestro: `npm run check` → lint, prettier, tsc OK; jest 7 suites / 50 testes passando (47 dados + 3 UI). .maestri/ adicionado ao .gitignore e .prettierignore. app.json: expo-sqlite com useSQLCipher:true. Instalados react-native-web e @expo/metro-runtime só para preview web da interface (portal "Interface ao vivo", `npx expo start --web`); expo-doctor 20/20.
- Pendências dos agentes: confirmar `crypto.randomUUID`/`getRandomValues` no Hermes do RN 0.88 (pode exigir expo-crypto + build); SQLCipher e Keychain só validáveis no aparelho; gradiente do card Hoje feito com faixas de View (sem expo-linear-gradient).
- Despachadas D-2 (agendador) e I-2 (UI ligada ao banco): execution/tasks/D-2.md e I-2.md.
- Build EAS de validação (id 9148bf08-6d5f-4a41-a010-35ce1db5bac8) foi disparado e CANCELADO pelo Maestro após o usuário dizer que não vale gastar build só para validar; status final "canceled" (consumo de cota não verificado). Projeto EAS criado/vinculado: @matthew9709/life-os (projectId em app.json). Regra: builds só para app realmente utilizável (memória feedback-eas-builds-only-usable).
- D-2 concluída (agendador, janela de 60, DST, idempotência). Revisão do Maestro: `npm run check` → lint/prettier/tsc OK; jest 15 suites / 92 testes passando. Pendências: pedir permissão de notificação na UI; Intl.DateTimeFormat com timeZone no Hermes e notificações reais só no aparelho.
- I-2 concluída e revisada: `npm run check` verde, 15 suítes / 92 testes. Decisões do Maestro: T2 vale (concluída sai da Hoje); instalado `expo-crypto` (nativo, entra no build único) para tirar dependência de globalThis.crypto no Hermes; despachadas D-3 e I-3.
- D-3 e I-3 concluídas e revisadas pelo Maestro: `npm run check` verde, 18 suítes / 102 testes; expo-doctor 20/20. App cobre os critérios v0.1 em código (captura, tarefas com editar/excluir/desfazer, lembretes com notificações locais e janela rolante, hábitos, T2). Pendências: editar lembrete/hábito sem UI; tudo só validável no iPhone. Decisão: primeiro build EAS real (dev-unsigned) disparado agora, pois há app utilizável.
- Build EAS aeec2b3d-071c-4532-8580-085eea7b0a3a (dev-unsigned) disparado; resultado pendente.
- RESULTADO do build EAS aeec2b3d (rota A): status ERRORED na fase "Prepare credentials" — `TypeError: Cannot read properties of undefined (reading 'data')` em IosCredentialsManager.prepare. Conclusão: o EAS exige credenciais para build de aparelho; `withoutCredentials` não serve (rota A descartada com evidência real; 1 build consumido/ tentado, cota não verificada). Passando à rota B: workflow `.github/workflows/build-ios-unsigned.yml` (GitHub Actions macos-26, repo público, expo prebuild + xcodebuild CODE_SIGNING_ALLOWED=NO → artefato .ipa). Ainda NÃO executado.
- Run Actions 47488572010: prebuild OK (projeto nativo LifeOS), mas o guarda achou aps-environment em ios/LifeOS/LifeOS.entitlements (plugin with-no-push rodava antes do expo-notifications). Correção: plugin movido para o início da lista (mods rodam em ordem inversa).
- Rota B VALIDADA no build: run 47488879682 (workflow build-ios-unsigned.yml, macos-26) → success em todas as etapas (prebuild, guarda sem aps-environment, xcodebuild CODE_SIGNING_ALLOWED=NO, empacotamento). Artefato baixado: LifeOS-unsigned.ipa (26,4 MB; contém Payload/LifeOS.app com EXDevLauncher/EXDevMenu). Guarda do entitlement passou no projeto nativo gerado. NÃO testado: instalação via Sideloadly, execução no iPhone, SQLCipher/Keychain no aparelho, abertura do Metro pela rede local. Artefato fica 7 dias no GitHub (Actions).
- Ideia do usuário: xtool como alternativa. Avaliação (web): só Swift/SwiftPM e exige Xcode.xip; não substitui a compilação RN/Pods. Mantida a rota GitHub Actions + Sideloadly; xtool fica como alternativa para a etapa de instalação (não testado).
- DEC-036: xtool substitui Sideloadly na etapa de instalar (decisão do usuário). WSL2 presente só com docker-desktop; usbipd não encontrado. Plano de PoC em INSTALLATION_WINDOWS.md. Nada instalado.
- DEC-037 (migração para Swift, condicionada à PoC xtool). Tag rn-prototype-v0.1 criada e enviada ao GitHub preservando o protótipo React Native. Nada removido.
- Reformulação: criado docs/ARCHITECTURE_SWIFT.md (Swift/SwiftUI + xtool, camadas, reaproveitamento, riscos, fases); TASKS T-0010..T-0013; ROADMAP e TECHNICAL_ARCHITECTURE anotados.
- Respostas do usuário: baixa Xcode.xip; mantém Apple ID grátis; descarta React após a PoC. Ubuntu ainda NÃO instalado no WSL (só docker-desktop). Pesquisa: docs do xtool indicam Xcode 27.1; issue #456 (modo de compatibilidade no iOS 27); Apple ID grátis aparece como suportado em relatos da comunidade (não verificado).
- Preferência do usuário: links úteis devem ser abertos no portal 'Navegador' do Maestri (memória salva).
- Xcode 27.1.xip baixado pelo portal Navegador (usuário já logado): 2.027.369.056 bytes (≈1,89 GiB, igual ao tamanho informado pela Apple). Movido para C:\Users\Matheus\xtool-setup\Xcode_27.1.xip (fora do repositório). *.xip adicionado ao .gitignore. Pendentes do usuário: Ubuntu no WSL e usbipd.
- T-0010 progresso: WSL Ubuntu 26.04 instalado sem admin (usuário dev, sudo sem senha); usbipd-win instalado via winget; Swift 6.4.3 (swiftly) e xtool 1.24.0 instalados no Ubuntu; usbmuxd/libimobiledevice-utils instalados. Próximo: xtool sdk install com o Xcode_27.1.xip, depois xtool auth login (usuário), bind do iPhone com usbipd.
- xtool sdk install falhou aos 18% com 'Cannot allocate memory' (WSL com 3,8 GB de 7,8 GB). Criado %USERPROFILE%\.wslconfig (memory=5GB, swap=12GB) e reiniciado o WSL (wsl --shutdown, também derruba o Docker Desktop WSL temporariamente).
- xtool SDK Darwin instalado (iPhoneOS27.1.sdk) após 3 tentativas (1ª: ENOMEM; 2ª: SIGILL aos 69% lendo de /mnt/c; 3ª OK com o .xip copiado para o ext4 do WSL). Próximo: criar app Hello, xtool auth login (usuário), usbipd bind do iPhone.
- T-0010 progresso: app SwiftUI 'Hello' criado (xtool new) e compilado no WSL: 'xtool dev build --ipa' → Build complete (22,29 s), gerou ~/poc/Hello/xtool/Hello.ipa (dentro do Ubuntu). AINDA NÃO assinado nem instalado: faltam xtool auth login (usuário) e iPhone conectado ao WSL.
- T-0010: usbipd bind OK (usuário), mas 'usbipd attach' falha ('Attach Request failed'; porta 3240 alcançável, vhci_hcd carregado). Alternativa documentada (xtool issue #19): relay via Apple Mobile Device Service do Windows (precisa de Apple.AppleMobileDeviceSupport + regra de firewall + portproxy 27015, admin). Instalação via winget foi negada pelo classificador de permissões; aguardando decisão do usuário.
- A pedido do usuário, adicionada regra local (não versionada) .claude/settings.local.json: allow Bash(winget install --id Apple.AppleMobileDeviceSupport*), só para instalar o Apple Mobile Device Support (ponte do iPhone para o xtool).
- Apple Mobile Device Support já instalado; serviço 'Apple Mobile Device Service' Running; usbmuxd do Windows em 127.0.0.1:27015. Falta (admin do usuário): regra de firewall para vEthernet (WSL (Hyper-V firewall)) e portproxy 172.20.240.1:27015 -> 127.0.0.1:27015; depois no WSL USBMUXD_SOCKET_ADDRESS=172.20.240.1:27015.
- T-0010: ponte iTunes funcionou. Com USBMUXD_SOCKET_ADDRESS=172.20.240.1:27015, 'xtool devices' lista 'iPhone de Matheus [usb]' (UDID 00008101-00151C8A3483001E). Falta xtool auth login (usuário) e xtool dev/install.
- Apple ID do usuário confirmado (via portal) com autenticação de dois fatores, 1 número de telefone confiável e 1 dispositivo confiável; login no navegador funcionou; xtool auth ainda 'Logged out'.
- xtool auth login -m password: chega até 'Code:' (login aceito, 2FA solicitado) mas o código não chega no iPhone/SMS; xtool usa serviço anisette de terceiros. iCloud 7.21 e Apple Application Support já instalados; Sideloadly disponível no winget (iOSGods.Sideloadly 0.60.0), não instalado.
- Decisão do usuário: esperar e tentar o código de novo no xtool (Sideloadly continua como plano B).
- T-0010: xtool auth login OK (token válido até 05/12/2027). Causa dos travamentos do xtool dev/devices: o 'usbipd attach --auto-attach' que eu deixei em segundo plano prendia o iPhone no WSL, escondendo-o do serviço iTunes; corrigido com taskkill do processo e 'usbipd detach --busid 1-2'. Depois disso 'xtool dev' (script ~/run-dev.sh no Ubuntu) fez Signing, Packaging, Connecting, Installing e Verifying 100%, EXIT=0. Falta confirmação visual do app Hello no iPhone (Modo de Desenvolvedor/confiar no perfil).
- T-0010 CONCLUÍDA (confirmada pelo usuário): app SwiftUI "Hello, world" compilado no WSL com xtool, assinado com Apple ID grátis e aberto no iPhone 12. Prova: build Windows/WSL → instalação USB → execução no aparelho, sem Mac, sem Xcode, sem Metro.
- T-0011/T-0012: PoC Swift em poc-swift/LifeOSPoc (SQLCipher via sqlcipher/SQLCipher.swift 4.10+, chave de 32 bytes no Keychain, teste de cabeçalho cifrado e chave errada, notificação local em 10 s). Compilação com xtool em andamento.
- PAUSA por memória: o Claude Code encerrou dois processos em segundo plano porque o PC ficou com pouca memória (a sessão `sleep` do Ubuntu e a compilação `xtool dev build` da PoC poc-swift/LifeOSPoc). Não é erro da PoC; a compilação NÃO terminou e não há resultado. Não reiniciei por conta própria, por orientação do sistema. Retomar quando o usuário pedir e houver memória livre (a máquina tem 7,8 GB; WSL configurado com 5 GB).
- T-0011/0012: PoC LifeOSPoc compilada (SQLCipher.swift via SwiftPM; sqlite3_key ligado com @_silgen_name) e instalada no iPhone (Verifying 100%). Falta o usuário abrir o app (com.personallifeos.poc) e tocar nos 2 botões; resultado ainda NÃO validado. Bundle id com Apple ID grátis pode precisar confiar no perfil.
- Criado CONTEXTO_CONSOLIDADO.md (resumo único de decisões, linha do tempo, lições e pendências); HANDOFF.md reescrito para o estado Swift.
