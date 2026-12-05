# Handoff

## Estado
Documentação revisada e viabilidade analisada em 2026-12-05. DEC-031/032/033 registradas (Apple ID grátis, só development build, sem backup na v0.1). Inventário parcial no EXECUTION_LOG. Produto não implementado.

## Maior risco
Com Apple ID grátis o EAS não assina build para aparelho. A T-0004 precisa achar uma rota de `.ipa` sem assinatura (build customizado do EAS ou runner macOS na nuvem). Se nenhuma funcionar, reabrir DEC-031 com o usuário.

## FigCraft
Modo bridge: rodar `tools/start-figcraft.ps1` (abre o app com `--control 7979` e pastas restritas) e usar o servidor MCP `figcraft-app` do `.mcp.json`. Sem janela: `figcraft-headless`. Testado em 2026-12-05 pelo Claude Code Desktop; ainda não testado de dentro do Maestri.

## Início
Use `START_MAESTRI.md` (prompt pronto para colar no Maestri). `CLAUDE.md` traz as regras lidas automaticamente pelo Claude Code.

## Próximas ações obrigatórias
1. Inventariar Windows, Git, Node, package manager, VS Code, Maestri, Claude Code.
2. Localizar instalação do FigCraft e skills ArtCraft disponíveis no Claude Code Desktop.
3. Ler as skills relevantes e registrar caminhos reais, versões e comandos.
4. Verificar se Maestri abre a pasta no VS Code e como executa terminais/agentes.
5. Validar o ciclo EAS Build → .ipa → Sideloadly → iPhone 12 (iOS 27), sem rodar build sem aprovação.
6. Fazer PoCs de build iOS sem assinatura + Sideloadly (DEC-031), SQLite criptografado/Keychain, notificações e FigCraft. Widgets e App Intents/Siri ficam para depois da v0.1.
7. Apresentar stack, riscos, custos e recomendação ao usuário; aguardar aprovação.

## Não fazer
Não iniciar nada fora da v0.1; não implementar Google; não criar servidor obrigatório; não inventar caminhos ou skills; não afirmar integração FigCraft/Maestri/VS Code sem teste; não substituir imagens originais.

Ao pausar: atualizar PROJECT_STATE, EXECUTION_LOG e HANDOFF com arquivos, comandos, resultados, bugs, bloqueios e próximo passo.
