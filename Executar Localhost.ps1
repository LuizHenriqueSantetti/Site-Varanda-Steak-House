$ErrorActionPreference = 'Stop'
$projectDir = $PSScriptRoot
$stateFile = Join-Path $projectDir '.varanda-server.json'
$stdoutLog = Join-Path $projectDir '.varanda-vite.log'
$stderrLog = Join-Path $projectDir '.varanda-vite-error.log'

function Test-VarandaSite([string]$Url) {
    try {
        $response = Invoke-WebRequest -Uri $Url -UseBasicParsing -TimeoutSec 2
        return $response.StatusCode -eq 200 -and $response.Content -match 'Varanda Steak House'
    } catch { return $false }
}

function Open-Site([string]$Url) {
    if ($env:VARANDA_NO_BROWSER -ne '1') { Start-Process $Url }
}

function Get-SavedServer {
    if (-not (Test-Path $stateFile)) { return $null }
    try {
        $state = Get-Content $stateFile -Raw | ConvertFrom-Json
        $process = Get-Process -Id $state.pid -ErrorAction Stop
        if ($process.ProcessName -eq 'node' -and (Test-VarandaSite $state.url)) { return $state }
    } catch {}
    Remove-Item $stateFile -Force -ErrorAction SilentlyContinue
    return $null
}

function Test-PortFree([int]$Port) {
    $listener = $null
    try {
        $listener = [Net.Sockets.TcpListener]::new([Net.IPAddress]::Loopback, $Port)
        $listener.Start()
        return $true
    } catch { return $false }
    finally { if ($listener) { $listener.Stop() } }
}

try {
    Set-Location $projectDir

    $node = Get-Command node.exe -ErrorAction SilentlyContinue
    if (-not $node) { throw 'Node.js nao esta instalado ou nao foi encontrado no PATH.' }

    $saved = Get-SavedServer
    if ($saved) {
        Write-Host 'O site ja esta em execucao.' -ForegroundColor Green
        Write-Host "Abrindo $($saved.url) no navegador..."
        Open-Site $saved.url
        exit 0
    }

    $defaultUrl = 'http://127.0.0.1:5173'
    if (Test-VarandaSite $defaultUrl) {
        Write-Host 'Servidor ja esta em execucao.' -ForegroundColor Green
        Write-Host "Abrindo $defaultUrl no navegador..."
        Open-Site $defaultUrl
        exit 0
    }

    if (-not (Test-Path (Join-Path $projectDir 'node_modules\vite\bin\vite.js'))) {
        $npm = Get-Command npm.cmd -ErrorAction SilentlyContinue
        if (-not $npm) { throw 'npm nao foi encontrado no PATH.' }
        Write-Host 'Dependencias ausentes. Executando npm install...'
        & $npm.Source install
        if ($LASTEXITCODE -ne 0) { throw "npm install terminou com o codigo $LASTEXITCODE." }
    }

    $port = 5173
    while (-not (Test-PortFree $port)) { $port++ }
    if ($port -ne 5173) {
        Write-Host 'A porta 5173 esta ocupada.' -ForegroundColor Yellow
        Write-Host "Iniciando automaticamente na porta $port..."
    }

    Write-Host 'Iniciando o Varanda Steak House...'
    Remove-Item $stdoutLog, $stderrLog -Force -ErrorAction SilentlyContinue
    $vite = Join-Path $projectDir 'node_modules\vite\bin\vite.js'
    # Alguns terminais/IDEs entregam Path e PATH ao mesmo tempo. O .NET no
    # Windows rejeita essa duplicidade ao criar processos; normalizamos somente
    # o ambiente deste lançador antes de iniciar o Node por caminho absoluto.
    $pathValue = $env:Path
    [Environment]::SetEnvironmentVariable('PATH', $null, 'Process')
    [Environment]::SetEnvironmentVariable('Path', $pathValue, 'Process')
    $arguments = "`"$vite`" --host 127.0.0.1 --port $port"
    $process = Start-Process -FilePath $node.Source -ArgumentList $arguments -WorkingDirectory $projectDir -WindowStyle Hidden -RedirectStandardOutput $stdoutLog -RedirectStandardError $stderrLog -PassThru
    $url = "http://127.0.0.1:$port"

    $ready = $false
    for ($attempt = 0; $attempt -lt 40; $attempt++) {
        Start-Sleep -Milliseconds 250
        if ($process.HasExited) { break }
        if (Test-VarandaSite $url) { $ready = $true; break }
    }
    if (-not $ready) {
        if (-not $process.HasExited) { Stop-Process -Id $process.Id -Force -ErrorAction SilentlyContinue }
        $details = if (Test-Path $stderrLog) { (Get-Content $stderrLog -Raw).Trim() } else { '' }
        throw "O Vite nao ficou disponivel no tempo esperado. $details"
    }

    @{ pid = $process.Id; url = $url; project = $projectDir; startedAt = (Get-Date).ToString('o') } |
        ConvertTo-Json | Set-Content $stateFile -Encoding UTF8

    Write-Host 'Servidor iniciado com sucesso.' -ForegroundColor Green
    Write-Host "Site disponivel em: $url"
    Write-Host 'Abrindo no navegador...'
    Open-Site $url
    exit 0
} catch {
    Write-Host 'Nao foi possivel iniciar o servidor.' -ForegroundColor Red
    Write-Host 'Verifique a mensagem abaixo.' -ForegroundColor Red
    Write-Host $_.Exception.Message
    if ($env:VARANDA_DEBUG -eq '1') { Write-Host $_.ScriptStackTrace }
    exit 1
}
