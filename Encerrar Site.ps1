$ErrorActionPreference = 'Stop'
$projectDir = $PSScriptRoot
$stateFile = Join-Path $projectDir '.varanda-server.json'

function Test-VarandaSite([string]$Url) {
    try {
        $response = Invoke-WebRequest -Uri $Url -UseBasicParsing -TimeoutSec 1
        return $response.StatusCode -eq 200 -and $response.Content -match 'Varanda Steak House'
    } catch { return $false }
}

function Get-ListeningPid([int]$Port) {
    $line = netstat -ano -p tcp | Select-String -Pattern "^\s*TCP\s+127\.0\.0\.1:$Port\s+\S+\s+LISTENING\s+(\d+)\s*$" | Select-Object -First 1
    if ($line -and $line.Matches[0].Groups[1].Value) { return [int]$line.Matches[0].Groups[1].Value }
    return $null
}

try {
    $candidatePids = @()
    if (Test-Path $stateFile) {
        $state = Get-Content $stateFile -Raw | ConvertFrom-Json
        if ($state.project -eq $projectDir) { $candidatePids += [int]$state.pid }
    }

    # Tambem encontra uma instancia antiga, anterior ao arquivo de estado.
    # So considera Node quando a pagina responde com a identidade deste site.
    foreach ($port in 5173..5190) {
        $pidForPort = Get-ListeningPid $port
        if ($pidForPort -and (Test-VarandaSite "http://127.0.0.1:$port")) {
            $candidatePids += $pidForPort
        }
    }

    $stopped = $false
    foreach ($candidatePid in ($candidatePids | Select-Object -Unique)) {
        $process = Get-Process -Id $candidatePid -ErrorAction SilentlyContinue
        if ($process -and $process.ProcessName -eq 'node') {
            Stop-Process -Id $process.Id -Force
            $stopped = $true
        }
    }
    Remove-Item $stateFile -Force -ErrorAction SilentlyContinue
    if ($stopped) {
        Write-Host 'Servidor do Varanda Steak House encerrado com sucesso.' -ForegroundColor Green
    } else {
        Write-Host 'Nenhum servidor do Varanda Steak House esta em execucao.'
    }
    exit 0
} catch {
    Write-Host 'Nao foi possivel encerrar o servidor do Varanda Steak House.' -ForegroundColor Red
    Write-Host $_.Exception.Message
    exit 1
}
