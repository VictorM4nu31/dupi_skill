# Capturas headless con Edge/Chrome. Uso: pwsh -File evidence\capture.ps1
$ErrorActionPreference = 'Continue'
$root = Split-Path -Parent $PSScriptRoot
$url = 'file:///' + (Join-Path $root 'index.html').Replace('\','/')
$edge = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
$chrome = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
$browser = if (Test-Path $chrome) { $chrome } else { $edge }
Write-Output "browser=$browser"
Write-Output "url=$url"
& $browser --headless=new --disable-gpu --no-sandbox --hide-scrollbars --window-size=1280,900 "--screenshot=$PSScriptRoot\desktop-1280.png" $url 2>&1 | Out-String | Write-Output
& $browser --headless=new --disable-gpu --no-sandbox --hide-scrollbars --window-size=320,720 "--screenshot=$PSScriptRoot\mobile-320.png" $url 2>&1 | Out-String | Write-Output
& $browser --headless=new --disable-gpu --no-sandbox --window-size=390,844 "--screenshot=$PSScriptRoot\mobile-390.png" "$url#contacto" 2>&1 | Out-String | Write-Output
Get-ChildItem $PSScriptRoot -Filter '*.png' | ForEach-Object { Write-Output "$($_.Name) $($_.Length) bytes" }
