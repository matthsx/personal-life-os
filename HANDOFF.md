# Handoff

## Estado (2026-12-07)
Leia primeiro `CONTEXTO_CONSOLIDADO.md` (resumo completo). Direção: migração para Swift/SwiftUI + xtool (DEC-037). PoC xtool (T-0010) passou: Hello rodou no iPhone 12. PoC de banco cifrado + Keychain + notificação (`poc-swift/LifeOSPoc`) está instalada no iPhone; aguarda o usuário testar os 2 botões. Protótipo React (102 testes) preservado na tag `rn-prototype-v0.1`.

## Próximo
1. Registrar o resultado da PoC no aparelho. 2. Se passar: T-0013 (revisar docs) e migração (Domain/Data/Platform/App em Swift, telas SwiftUI do design). 3. Reativar Alicerce/Prisma com tarefas Swift.

## Cuidados
Uma compilação por vez (pouca RAM). Não deixar `usbipd attach` ativo. Não usar `maestri ask` para comandos interativos. Ver lições em `CONTEXTO_CONSOLIDADO.md` e `docs/XTOOL_WORKFLOW.md`.

## Não fazer
Fora da v0.1; Google; servidor; inventar resultados; declarar PoC aprovada sem o teste no aparelho.
