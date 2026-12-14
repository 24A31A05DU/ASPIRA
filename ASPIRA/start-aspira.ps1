$ErrorActionPreference = "Stop"
$serverUrl = "http://127.0.0.1:8000"
$dashboardUrl = "$serverUrl/dashboard.html"
$secureKey = Read-Host "Enter your new Grok API key" -AsSecureString

if ($secureKey.Length -eq 0) {
    throw "A Grok API key is required to start the ASPIRA assistant."
}

$keyPointer = [IntPtr]::Zero
$serverProcess = $null

try {
    $keyPointer = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secureKey)
    $env:GROK_API_KEY = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($keyPointer)

    $pythonCommand = Get-Command python -ErrorAction Stop
    $serverProcess = Start-Process `
        -FilePath $pythonCommand.Source `
        -ArgumentList "server.py" `
        -WorkingDirectory $PSScriptRoot `
        -PassThru
}
finally {
    Remove-Item Env:GROK_API_KEY -ErrorAction SilentlyContinue
    if ($keyPointer -ne [IntPtr]::Zero) {
        [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($keyPointer)
    }
    $secureKey.Dispose()
}

$ready = $false
for ($attempt = 0; $attempt -lt 30; $attempt++) {
    if ($serverProcess.HasExited) {
        throw "The ASPIRA server stopped before it became ready. Check its console for errors."
    }

    try {
        $health = Invoke-RestMethod -Uri "$serverUrl/healthz" -TimeoutSec 2
        if ($health.ok -eq $true) {
            $ready = $true
            break
        }
    }
    catch {
        Start-Sleep -Seconds 1
    }
}

if (-not $ready) {
    Stop-Process -Id $serverProcess.Id
    throw "ASPIRA did not become ready at $serverUrl. Check the server console for errors."
}

Write-Host "ASPIRA is running at $serverUrl"
Start-Process $dashboardUrl
Write-Host "Keep the server console open while using ASPIRA. Press Ctrl+C there to stop it."
