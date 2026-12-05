# CLAUDE.md — Personal Life OS

Este arquivo é lido automaticamente pelo Claude Code ao abrir o projeto. Ele resume as regras; os detalhes estão nos documentos citados.

## O projeto
App pessoal de organização para pessoas com TDAH. Alvo único agora: iPhone. Desenvolvimento em Windows 11, sem Mac e sem Xcode local. Offline-first, sem servidor, sem conta, sem Google.

## Antes de qualquer tarefa
1. Leia `AGENT_INDEX.md`, `PROJECT_STATE.md`, `HANDOFF.md` e `DECISIONS.md`.
2. Leia só os demais documentos que a tarefa exige (tabela no `AGENT_INDEX.md`). Economize contexto: o usuário está no plano Claude Pro e os limites de uso são reais.
3. Documentação aprovada é a fonte de verdade. Não invente requisitos, ferramentas, caminhos, skills nem resultados de teste.

## Escopo atual: v0.1 (DEC-030)
Captura rápida, tela Hoje, tarefas, lembretes e hábitos. Nada além disso até a v0.1 estar em uso real no iPhone. Calendário completo, notas, medicamentos, foco, gamificação, IA, widgets e Siri ficam para depois, na ordem do `docs/ROADMAP.md`.

## Ciclo de teste (DEC-025)
Maestri + Claude Code → EAS Build (nuvem) → `.ipa` → Sideloadly no Windows → iPhone 12 com iOS 27.
- Use um development build (`expo-dev-client`) instalado uma vez. Mudança só de JavaScript/TypeScript roda pelo Metro no PC, pela rede local, sem novo build.
- Novo build no EAS só quando mudar dependência nativa, config plugin, permissões ou `app.json`/`app.config`. O plano grátis do EAS tem cota mensal de builds de iOS em fila de baixa prioridade. Antes de disparar um build, diga ao usuário por que ele é necessário.
- Expo Go não serve para este projeto (SQLCipher e outros módulos nativos).
- Apple ID grátis (DEC-031): o EAS não assina app para aparelho sem conta paga. O `.ipa` sai sem assinatura (build customizado do EAS ou runner macOS na nuvem, definido na T-0004) e o Sideloadly assina. Reinstalar a cada 7 dias. Sem push remoto, App Groups ou Siri.
- Só development build na v0.1 (DEC-032): o app depende do PC ligado com o Metro. Sem backup na v0.1 (DEC-033).

## Regras fixas
- Notificações: agendador com janela rolante, respeitando o limite de cerca de 64 notificações locais pendentes do iOS (DEC-026).
- Medicamentos (quando chegarem): notificação comum, que respeita o modo Foco. Sem Critical Alerts e sem pedir entitlements especiais (DEC-027). Nunca sugerir ou alterar dose.
- Chave de recuperação: TXT legível por enquanto, conforme DEC-015/016/028. Não mude sem aprovação.
- Design: FigCraft + skills ArtCraft locais (DEC-029). Procure as skills na instalação local. Se não encontrar, pare e avise o usuário para ele instalar. Não instale nada por conta própria.
- Referências visuais: `assets/design-references/`. Se a pasta estiver vazia, peça as imagens ao usuário antes de qualquer trabalho visual.
- Código: siga `docs/CODE_QUALITY_STANDARDS.md`. Identificadores em inglês, interface em português.
- Nunca declare teste aprovado sem executá-lo. Nunca conclua funcionalidade sem os critérios de `execution/ACCEPTANCE_CRITERIA.md`.
- Instalação de ferramentas, custos, permissões elevadas e mudanças de escopo ou arquitetura exigem aprovação do usuário.

## Ao pausar ou terminar
Atualize `PROJECT_STATE.md`, `EXECUTION_LOG.md` e `HANDOFF.md` com arquivos alterados, comandos, resultados reais, bugs, bloqueios e próximo passo.
