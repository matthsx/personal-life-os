# Technical Architecture — proposta sujeita a PoC

Arquitetura offline-first; domínio separado da UI e dos adaptadores; SQLite local por DAL/repositories; anexos no filesystem com metadados no banco; UUIDs, migrações, transações e integridade.

Camadas conceituais: Presentation; Application/use cases; Domain; Data/repositories; Platform adapters (Keychain, notificações, widgets, voz); External adapters futuros, desligados por padrão.

React Native + Expo é hipótese inicial, não decisão fechada. Validar build iOS em nuvem a partir de Windows e suporte real a módulos nativos, widgets, App Intents/Siri, notificações, criptografia SQLite e Keychain. Não presumir que tudo é coberto por Expo sem código nativo. Avaliar trade-offs e apresentar ao usuário.

Não acoplar regras à UI; não acessar SQLite diretamente em componentes; não criar abstrações sem necessidade; não implementar plataformas adicionais agora. Preparar separação de domínio para avaliar Swift/SwiftUI futuro, sem prometer migração automática.

## Atualização 2026-12-05 (DEC-036/037)
A direção passou a ser Swift/SwiftUI nativo com xtool, condicionada à PoC. Ver docs/ARCHITECTURE_SWIFT.md. O texto acima descreve a hipótese React Native/Expo, mantida como linha de segurança até a PoC passar.
