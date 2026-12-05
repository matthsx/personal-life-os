# Proposta de stack v0.1 (T-0008) — AGUARDANDO APROVAÇÃO

Base: DEC-001..033. Não testado em build real ainda (T-0004 em espera).

| Área | Escolha | Motivo | Risco |
|---|---|---|---|
| App | Expo SDK 58 + React Native 0.88 + TypeScript estrito | doctor 20/20 com Node 26; build em nuvem sem Mac | rota de `.ipa` sem assinatura não validada |
| Navegação | expo-router | padrão do SDK, abas inferiores nativas | — |
| Banco | expo-sqlite com SQLCipher | DEC-006/009 | chave no Keychain após reinstalação (T-0005) |
| Chave | expo-secure-store | Keychain | idem |
| Acesso a dados | repositories próprios com SQL direto + migrações versionadas | sem ORM: menos dependência, UI nunca toca o banco | mais SQL manual |
| Notificações | expo-notifications (só locais) + agendador próprio de janela rolante | DEC-026 | entitlement de push removido por plugin, a confirmar no .ipa |
| Estado de UI | React state + hooks sobre os repositories (sem lib global na v0.1) | simplicidade | revisar se crescer |
| Datas | date-fns | funções puras testáveis | — |
| Qualidade | ESLint, Prettier, `tsc --noEmit`, Jest (jest-expo) | CODE_QUALITY_STANDARDS | — |
| E2E | adiado; Maestro avaliado depois da v0.1 | exige simulador/macOS | — |
| CI | GitHub Actions (lint, tipos, testes em Linux) | grátis em repo público | — |

Camadas (src/): `domain/` (regras puras), `data/` (repositories, migrações), `platform/` (keychain, notificações), `ui/` (telas e componentes, tokens de design). Domínio sem import de React ou Expo.

Fora da proposta: widgets, Siri, IA, servidor, Google, backup.
