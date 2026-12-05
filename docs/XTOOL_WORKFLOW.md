# Fluxo de build e instalação com xtool (validado em 2026-12-05)

Ambiente: Windows 11 + WSL2 Ubuntu 26.04 (usuário `dev`), Swift 6.4.3 (swiftly), xtool 1.24.0, SDK Darwin do Xcode 27.1 (iPhoneOS27.1.sdk). WSL com 5 GB de RAM e 12 GB de swap (`%USERPROFILE%\.wslconfig`), necessário para extrair o SDK.

## Conexão com o iPhone (ponte iTunes)
O `usbipd attach` falhou com o iPhone ("Attach Request failed"). Funciona a ponte do Apple Mobile Device Service do Windows:
1. Instalados: Apple Mobile Device Support, iCloud, Apple Application Support.
2. Admin, uma vez: `New-NetFirewallRule -DisplayName "WSL" -Direction Inbound -InterfaceAlias "vEthernet (WSL (Hyper-V firewall))" -Action Allow` e `netsh interface portproxy add v4tov4 listenport=27015 listenaddress=172.20.240.1 connectaddress=127.0.0.1 connectport=27015`.
3. No Ubuntu: `export USBMUXD_SOCKET_ADDRESS=172.20.240.1:27015` (já em ~/.bashrc). O IP do gateway pode mudar após reiniciar o WSL (conferir com `ip route`).
4. NÃO deixar `usbipd attach` ligado: ele prende o iPhone no WSL e o esconde do serviço iTunes. Se travar: `usbipd detach --busid <id>`.

## Comandos
- Login (uma vez por ano): no terminal, `xtool auth login -m password` (código 2FA pode demorar; não repetir várias vezes).
- Compilar: `xtool dev build --ipa` (gera xtool/<App>.ipa).
- Compilar, assinar e instalar: `xtool dev` (usar script com log para ver a saída).
- Reinstalar a cada 7 dias (Apple ID grátis).
- Em shell integrado do Maestri, não mandar comandos interativos por `maestri ask` (o Enter automático quebra prompts).
