# START_MAESTRI.md — prompt de início

Como usar: no Maestri, abra a pasta `PERSONAL-LIFE-OS` como workspace, inicie um terminal com Claude Code nessa pasta e cole o bloco abaixo inteiro.

Antes de colar:
- Se quiser que o Maestri use o FigCraft com a janela visível (modo bridge), abra-o com `powershell -ExecutionPolicy Bypass -File tools\start-figcraft.ps1`. Na primeira vez, o Claude Code vai pedir para aprovar os servidores MCP do arquivo `.mcp.json` do projeto.
- Se for instalar Sideloadly, iTunes e iCloud, siga o guia no fim de `INSTALLATION_WINDOWS.md`.

---

```markdown
Você é o orquestrador do projeto Personal Life OS (app de organização para TDAH, iPhone, offline-first). Trabalhe só dentro desta pasta.

## Contexto obrigatório
Leia nesta ordem: CLAUDE.md, AGENT_INDEX.md, PROJECT_STATE.md, HANDOFF.md, DECISIONS.md (atenção a DEC-031, DEC-032 e DEC-033).
Depois leia apenas: execution/TASKS.md, execution/MAESTRI_INSTRUCTIONS.md, INSTALLATION_WINDOWS.md e docs/TEST_STRATEGY.md.
Não leia o restante agora. Economize contexto (plano Claude Pro): use no máximo um agente por vez e só quando necessário.

## Objetivo desta sessão
Concluir a Etapa 0 e preparar a PoC do ciclo de teste. Não escrever nenhuma funcionalidade do app.

### T-0001 Inventário do ambiente — conferir e completar
Já registrado em 2026-12-05 (ver EXECUTION_LOG.md): git 2.56.1, Node v26.13.1, npm 11.20.0, VS Code 1.149.0, Claude Code 2.1.335, Maestri instalado. Não encontrados: pnpm, yarn, eas-cli, Sideloadly, iTunes, iCloud.
1. Confirme as versões acima rodando os comandos de novo. Para o EAS use `npx --no-install eas-cli --version` (não baixe o pacote).
2. Verifique se o Maestri abre a pasta no VS Code. Se não houver essa ação, teste `code .`.
3. Confirme na documentação oficial do Expo se o Node v26 é compatível com o SDK atual. Se não for, me avise antes de sugerir outra versão.

### T-0002 Skills ArtCraft e FigCraft — conferir o MCP
Já feito e testado em 2026-12-05 (ver EXECUTION_LOG.md): FigCraft 0.19.0 em `C:\Program Files\ArtCraft\FigCraft` (`figcraft.exe` e `figcraft-cli.exe`); skill em `C:\Users\Matheus\.claude\skills\figcraft\` (escrita para a 0.18.1). `.mcp.json` na raiz com dois servidores: `figcraft-app` (modo bridge, `mcp --attach 7979`, comanda a janela aberta por `tools\start-figcraft.ps1`) e `figcraft-headless` (sem janela). Ambos só leem `assets/design-references/` e `design/` e só escrevem em `design/`.
1. Confirme que as ferramentas MCP `figcraft-app` e `figcraft-headless` aparecem nesta sessão. Se não aparecerem, me diga o que o Maestri mostra; não edite `.mcp.json` sem me perguntar.
2. Se a janela do FigCraft estiver aberta, chame `inspect_ui` no `figcraft-app` e registre o resultado. Não crie telas ainda.

### T-0003 Imagens de referência — concluída
As 3 imagens estão em `assets/design-references/` e a tabela do LEIA-ME.md foi preenchida. Não refaça. Elas contêm dados de terceiros: não as envie para repositório público.

### T-0004 PoC do ciclo de teste com Apple ID grátis (DEC-031, DEC-032)
Fato já verificado: o EAS Build só gera build assinado para aparelho com conta paga do Apple Developer. Com Apple ID grátis, o caminho é gerar um `.ipa` SEM assinatura na nuvem e assinar no Sideloadly.
Pesquise na documentação oficial (Expo/EAS, GitHub, Sideloadly), não de memória, e me traga um plano curto com:
1. Versão atual do Expo SDK e se ela suporta iOS 27.
2. Rota A — build customizado do EAS (`withoutCredentials` / custom build steps) que produza um `.ipa` de development build sem assinatura para aparelho. Diga se é suportado oficialmente e como fica o `eas.json`.
3. Rota B — runner macOS na nuvem (ex.: GitHub Actions com `expo prebuild` + `xcodebuild` sem assinatura). Diga custo e minutos grátis de macOS para repositório privado e público, e o que eu preciso criar (conta, repositório).
4. Recomende uma rota com motivo. Não crie contas nem repositórios.
5. Sideloadly com Apple ID grátis: validade (7 dias), limite de 3 apps e 10 App IDs por semana, pré-requisitos no Windows (iTunes e iCloud do site da Apple, não da Microsoft Store) e Modo de Desenvolvedor no iPhone. Diga o que eu preciso instalar e com que permissões. Eu mesmo instalo.
6. Entitlements: o `expo-notifications` adiciona `aps-environment` (push), que não pode ser assinado com Apple ID grátis. Descubra como remover isso (config plugin ou opção do Sideloadly) mantendo as notificações LOCAIS funcionando.
7. Keychain: a chave do SQLCipher precisa continuar acessível depois de cada reinstalação semanal pelo Sideloadly com o mesmo Apple ID. Explique o que mantém isso (bundle ID, team ID, access group) e o que faz a chave se perder. Sem backup na v0.1 (DEC-033), perder a chave = perder todos os dados.
8. Como o iPhone conecta ao Metro no PC pela rede local (DEC-032) e o que fazer se o firewall do Windows bloquear.
9. Cota grátis atual de builds iOS do EAS (se a rota A for usada).
Depois crie um projeto Expo mínimo em `poc/build-pipeline/`: tela "Olá", `expo-dev-client`, `expo-sqlite` com SQLCipher ligado, `expo-notifications` sem o entitlement de push, `expo-secure-store` para a chave. Deixe a configuração da rota recomendada pronta e PARE antes de qualquer build. Peça minha aprovação e, se precisar, meu login no Expo ou no GitHub (eu mesmo faço o login).

## Regras
- Não implemente nada fora das tarefas acima. Não comece módulos do app. Widgets e Siri estão fora até depois da v0.1.
- Não instale ferramentas, não crie contas, não aceite termos e não gaste dinheiro sem me perguntar antes, explicando finalidade e custo.
- Não invente caminhos, versões ou resultados. Se algo não foi testado, diga "não testado".
- Evite dois agentes editando o mesmo arquivo.
- Se o Maestri tiver sticky notes, use uma para o status das tarefas T-0001 a T-0004.

## Ao terminar ou pausar
1. Atualize PROJECT_STATE.md, EXECUTION_LOG.md, HANDOFF.md e execution/TASKS.md com resultados reais, comandos e bloqueios.
2. Me entregue um resumo curto: o que foi encontrado, a rota recomendada para o build, o que eu preciso instalar ou criar, o que precisa de decisão minha e o próximo passo.
```
