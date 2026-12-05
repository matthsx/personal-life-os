# Test Strategy

Nenhuma funcionalidade concluída apenas por código escrito.

Pirâmide: unitários (domínio, datas, recorrência, XP); integração (repositories, SQLite, migrações, notificações); E2E (fluxos críticos); UI/visual; acessibilidade; segurança; offline; performance.

Ciclo: requisito aprovado → critérios de aceite → implementação pequena → testes automatizados → correção → revisão → regressão → documentação.

Registrar comando, ambiente, versão, resultado e limitações. Não inventar testes. Falhas geram bugs com ID. Cobrir regras críticas, backup/restore, migrações, recorrência, timezone e criptografia; não perseguir percentual isolado.

## Onde os testes rodam (DEC-025)
- Unitários e integração de domínio/persistência: no Windows (Node).
- Dispositivo: development build sem assinatura gerado na nuvem (DEC-031), assinado e instalado com Sideloadly no iPhone 12 (iOS 27). Mudanças só de JS/TS via Metro na rede local, sem novo build. O app só roda com o PC ligado (DEC-032) e precisa ser reinstalado a cada 7 dias.
- Sem simulador iOS local e sem Detox (exige macOS). E2E automatizado no iOS, se adotado, via Maestro em EAS Workflows, avaliando cota e custo antes.
- Builds no EAS só quando houver mudança nativa; registrar motivo de cada build.
