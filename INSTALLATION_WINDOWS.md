# Ferramentas e instalação — Windows

Versões exatas devem ser consultadas em fontes oficiais no momento da instalação e registradas; não fixar números potencialmente desatualizados.

## Essenciais
- Windows atualizado.
- Git for Windows.
- Visual Studio Code.
- Node.js LTS compatível com a stack escolhida.
- Um package manager padronizado (npm/pnpm/yarn).
- Maestri para Windows.
- Claude Code/Claude Code Desktop pelo canal oficial.
- FigCraft CLI/MCP conforme documentação e skills locais.
- Expo Application Services (EAS) para build iOS em nuvem (plano grátis tem cota mensal de builds iOS).
- Sideloadly no Windows para instalar o .ipa no iPhone 12 (DEC-025), com Apple ID grátis (DEC-031). Exige iTunes e iCloud na versão do site da Apple (não a da Microsoft Store) e Modo de Desenvolvedor ativo no iPhone. Instalação feita pelo usuário.
- Para gerar .ipa sem assinatura: build customizado do EAS ou runner macOS na nuvem (ex.: GitHub Actions, exige conta e repositório). Definir na PoC T-0004, com custo e cota.

## Condicionais
Android Studio apenas se emulador Android for útil; ferramentas de lint/format/type-check definidas após stack; GitHub ou remoto Git opcional.

## Sequência
1. Instalar Git e VS Code.
2. Instalar Node LTS.
3. Instalar Maestri e Claude Code.
4. Localizar skills ArtCraft e instalar FigCraft conforme documentação local.
5. Validar `git --version`, `node --version`, `npm --version`, `code --version`.
6. Abrir workspace no VS Code; restringir agente ao diretório do projeto.
7. Validar build iOS remoto antes de desenvolver recursos nativos.

Xcode não é instalado no Windows. Build iOS pode exigir conta/certificados Apple e serviço remoto. Não comprar serviço nem instalar extensão sem apresentar finalidade, permissões e custo ao usuário.

## Guia: Sideloadly, iTunes e iCloud (feito pelo usuário)
Fonte: página oficial do Sideloadly (sideloadly.io e sideloadly.io/faq), consultada em 2026-12-05.

1. **Remover as versões da Microsoft Store**, se existirem: Configurações → Aplicativos → Aplicativos instalados → desinstalar "iTunes" e "iCloud" da Store. O Sideloadly não funciona bem com elas.
2. **iTunes (versão web, 64 bits):** https://www.apple.com/itunes/download/win64 — instalar normalmente (pede permissão de administrador para os drivers de dispositivo Apple).
3. **iCloud (versão web):** o próprio Sideloadly indica este instalador, hospedado no servidor da Apple (versão antiga, de 2020): https://updates.cdn-apple.com/2020/windows/001-39935-20200911-1A70AA56-F448-11EA-8CC0-99D41950005E/iCloudSetup.exe — instalar e reiniciar o PC. A Apple hoje só distribui o iCloud novo pela Store; não use essa.
4. **Sideloadly (Windows 64 bits):** https://sideloadly.io/SideloadlySetup64.exe (versão listada no site: 0.80.0).
5. **Primeira conexão:** ligar o iPhone por cabo, abrir o iTunes, tocar em "Confiar" no iPhone e digitar o código.
6. **Modo de Desenvolvedor no iPhone (iOS 16+):** Ajustes → Privacidade e Segurança → Modo de Desenvolvedor → ligar; o iPhone reinicia e pede confirmação. A opção pode só aparecer depois do primeiro app instalado pelo Sideloadly.
7. **Apple ID:** o Sideloadly pede o Apple ID e a senha para assinar o app. Recomenda-se um Apple ID secundário só para isso; a senha é digitada pelo usuário no Sideloadly, nunca por agente.

Limites com Apple ID grátis (FAQ do Sideloadly): o app funciona por 7 dias e depois precisa ser instalado de novo com o mesmo Apple ID; no máximo 3 apps instalados assim; até 10 App IDs a cada 7 dias. O Sideloadly Daemon pode renovar sozinho quando o iPhone é detectado por cabo ou Wi-Fi.
Se o Sideloadly não detectar o iPhone: reinstalar iTunes e iCloud web, reiniciar o PC, abrir o iTunes com o iPhone conectado e tocar em "Confiar".
A FAQ não descreve opção para remover entitlements (relevante para o `aps-environment` do expo-notifications): isso continua a verificar na T-0004.

## xtool (DEC-036) — plano de instalação e PoC (não testado)
Fonte: https://github.com/xtool-org/xtool (README) e guias da comunidade; conferir em xtool.sh antes de cada passo.
1. WSL2 já existe nesta máquina (só a distro `docker-desktop`). Instalar Ubuntu: `wsl --install -d Ubuntu` (pode pedir administrador e reinício).
2. No Ubuntu: `sudo apt-get update && sudo apt-get install usbmuxd` e instalar o xtool pelo método do README.
3. No Windows: instalar `usbipd-win` (`winget install usbipd`), depois `usbipd list`, `usbipd bind --busid <id>`, `usbipd attach --wsl --busid <id>` com o iPhone conectado.
4. Login com o Apple ID no xtool; instalar o .ipa baixado do GitHub Actions com `xtool install <arquivo.ipa>` (sintaxe a confirmar).
5. Pontos abertos: Apple ID grátis aceito? precisa de Xcode.xip só para instalar? Se falhar, voltar ao Sideloadly (plano B, guia acima).
