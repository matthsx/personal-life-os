# Abre o FigCraft com o canal de controle local (porta 7979) para o modo bridge do MCP.
# O acesso a arquivos fica restrito às pastas de design do projeto.
# Uso: powershell -ExecutionPolicy Bypass -File tools\start-figcraft.ps1

$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
$figcraftApp = 'C:\Program Files\ArtCraft\FigCraft\figcraft.exe'
$controlPort = 7979

$referencesDir = Join-Path $projectRoot 'assets\design-references'
$designDir = Join-Path $projectRoot 'design'

if (-not (Test-Path $figcraftApp)) { throw "FigCraft não encontrado em $figcraftApp" }
if (-not (Test-Path $designDir)) { New-Item -ItemType Directory -Path $designDir | Out-Null }

Start-Process -FilePath $figcraftApp -ArgumentList @(
    '--control', $controlPort,
    '--automation-read-root', "`"$referencesDir`"",
    '--automation-read-root', "`"$designDir`"",
    '--automation-write-root', "`"$designDir`""
)
Write-Output "FigCraft aberto com canal de controle em 127.0.0.1:$controlPort"
