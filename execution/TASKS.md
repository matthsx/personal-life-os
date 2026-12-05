# Initial Task Backlog
- T-0001 Inventário de ambiente — pendente.
- T-0002 Inventário e leitura de skills ArtCraft locais — FigCraft 0.19.0 encontrado; MCP headless e bridge configurados e testados; falta confirmar dentro do Maestri.
- T-0003 Imagens originais em assets/design-references/ — concluída (tabela no LEIA-ME.md).
- T-0004 Build sem assinatura — rota A (EAS) falhou; rota B (GitHub Actions) gerou o .ipa sem assinatura (run 47488879682). Falta instalar via Sideloadly no iPhone (depende do usuário).
  Atualização 2026-12-05: pesquisa iniciada; rota B (GitHub Actions macOS) parece a mais viável; aguardando decisão do usuário (ver EXECUTION_LOG).
- T-0005 PoC SQLite criptografado/Keychain — pendente. Verificar se a chave no Keychain sobrevive à reinstalação semanal pelo Sideloadly (DEC-031/033).
- T-0006 PoC notificações com janela rolante (limite ~64) — pendente. Widgets/App Intents adiados para depois da v0.1.
- T-0007 PoC FigCraft + Maestri + Claude Code — MCP pronto (`.mcp.json`, `tools/start-figcraft.ps1`); falta testar a partir do Maestri.
- T-0008 Proposta de stack — APROVADA (DEC-034), sujeita ao resultado da T-0004.
- T-0009 Critérios de aceite da v0.1 — APROVADOS em 2026-12-05 (execution/ACCEPTANCE_CRITERIA_V0_1.md).
- T-0010 PoC xtool: instalar Ubuntu no WSL, xtool, usbipd; app SwiftUI "Olá" instalado no iPhone 12 com Apple ID grátis — pendente (depende do usuário: Ubuntu, Xcode.xip, cabo, Apple ID).
- T-0011 PoC dados em Swift: SQLite criptografado (SQLCipher/GRDB) + chave no Keychain + sobrevivência à reinstalação — pendente.
- T-0012 PoC notificação local em Swift — pendente.
- T-0013 Revisar PRD/ROADMAP/TEST_STRATEGY/TECHNICAL_ARCHITECTURE para refletir DEC-036/037 se a PoC passar — pendente.
