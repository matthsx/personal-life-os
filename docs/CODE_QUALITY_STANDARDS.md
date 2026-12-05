# Code Quality Standards

**Princípio: código limpo desde o primeiro commit.** Não acumular dívida esperando limpeza posterior.

## Nomes
Nomes expressam intenção; evitar abreviações obscuras e genéricos (`data`, `temp`, `obj`) quando há termo específico. Seguir convenções idiomáticas. Booleanos expressam condição (`is...`, `has...`, `can...`); funções/métodos usam verbos; tipos/entidades, substantivos. Preferir inglês técnico consistente nos identificadores e português na interface, salvo decisão posterior.

## Design
Responsabilidade única e alta coesão; evitar duplicação real; não abstrair prematuramente; separar UI, aplicação, domínio, persistência e adaptadores; evitar componentes artificiosamente fragmentados, dependências circulares e estado global mutável desnecessário.

## Higiene
Remover imports, variáveis, funções, arquivos, flags e comentários sem uso. Não deixar código morto, mocks temporários, logs de depuração ou TODOs vagos. TODO precisa de contexto e referência de tarefa. Comentários explicam por quê, não repetem o código. Não adicionar dependência para trivialidade sem justificativa.

## Robustez
Validar dados nas fronteiras; tratar erros explicitamente; evitar `any`/casts inseguros sem justificativa; não usar catch vazio/fallback silencioso; considerar concorrência, cancelamento e ciclo de vida.

## Refatoração segura
Entender comportamento e testes antes de refatorar; fazer mudanças pequenas; não misturar refatoração ampla com feature sem necessidade; executar testes antes/depois; não remover código aparentemente redundante sem confirmar contratos/efeitos. Se cobertura insuficiente, criar testes de caracterização.

## Revisão por tarefa
A solução é a menor solução clara? Há lógica duplicada? Nomes são claros? Existem imports/estados sem uso? Há complexidade desnecessária? Erros/bordas estão cobertos? Testes cobrem comportamento/regressão? Documentação está atualizada? Diff contém mudanças alheias? Privacidade/arquitetura foram respeitadas?

Configurar formatter, linter, análise estática e type-check após escolha da stack. Não desativar regras para fazer build passar sem justificar.
