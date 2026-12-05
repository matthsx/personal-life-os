# Maestri — instruções operacionais

## Papel
Maestri orquestra; Claude Code implementa; usuário acompanha e aprova mudanças de escopo.

## Primeira inicialização
1. Abrir pasta raiz do projeto.
2. Ler AGENT_INDEX, PROJECT_STATE, HANDOFF e DECISIONS.
3. Inventariar ferramentas antes de executar comandos.
4. Confirmar VS Code e verificar se Maestri consegue abrir o diretório nele.
5. Verificar `git --version`, `node --version`, package manager e Claude Code.
6. Pesquisar instalação local do Claude Code Desktop e diretórios/mecanismo de skills. Localizar skills ArtCraft/FigCraft, ler SKILL.md e referências. Registrar caminhos reais; não adivinhar.
7. Pesquisar FigCraft CLI/MCP e validar comandos pela documentação local/`--help`.
8. Não instalar nem alterar ferramentas sem explicar finalidade; pedir aprovação para custos, permissões elevadas ou impacto no sistema.

## VS Code
VS Code está disponível. Verificar se Maestri tem ação de abrir pasta no editor configurado. Se não, testar `code .` apenas se `code` estiver no PATH; alternativa é abrir VS Code manualmente e selecionar a pasta. Não afirmar que Maestri incorpora qualquer janela desktop sem teste. Claude Code pode operar em terminal próprio.

## Skills ArtCraft/FigCraft
Pesquisar na instalação local, ler instruções completas, seguir comandos documentados e registrar nome/caminho/versão/tarefa. Não reinventar procedimento já documentado.

## Agentes e continuidade
Ativar agentes sob demanda; evitar edição concorrente. Usar índice e leitura direcionada. Atualizar sticky notes se disponíveis. Ao parar, atualizar PROJECT_STATE, EXECUTION_LOG e HANDOFF com arquivos, comandos, resultados, bugs, bloqueios e próximo passo.

## Limites
Não redefinir produto; não implementar Google Calendar/Drive/login Google no MVP; não adicionar servidor obrigatório. Alterações de escopo/arquitetura exigem aprovação.
