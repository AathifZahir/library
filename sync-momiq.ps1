# Sync MomIQ pages from the local artifacts folder, rebuild the change-log HTML, commit and push.
$ErrorActionPreference = 'Stop'
$src  = 'C:\Users\aathi\OneDrive\Documents\MintBox\Fawzan - Client\Phase 1\artifacts'
$repo = $PSScriptRoot
$dst  = Join-Path $repo 'momiq'

Copy-Item (Join-Path $src 'srs-v1-status.html') $dst -Force
Copy-Item (Join-Path $src 'payment-options.html') $dst -Force
Copy-Item (Join-Path $src 'status.html') $dst -Force
$gt = Join-Path $dst 'v2.1-gap-tracker'
if (Test-Path $gt) { Remove-Item $gt -Recurse -Force }
Copy-Item (Join-Path $src 'v2.1-gap-tracker') $gt -Recurse -Force

# v3.1 tracker: only the files the page needs (no working notes or build files).
$g3 = Join-Path $dst 'v3.1-gap-tracker'
New-Item -ItemType Directory -Force $g3 | Out-Null
foreach ($f in 'index.html', 'gaps.js', 'gaps.json') { Copy-Item (Join-Path $src "v3.1-gap-tracker\$f") $g3 -Force }

$body = (npx --yes marked --gfm -i (Join-Path $src 'srs-v3.1-change-log.md')) -join "`n"
$css = 'body{font-family:system-ui,sans-serif;max-width:900px;margin:2rem auto;padding:0 1rem;line-height:1.6;color:#222}table{border-collapse:collapse;width:100%;margin:1rem 0}th,td{border:1px solid #ccc;padding:6px 10px;text-align:left;vertical-align:top}th{background:#f3f4f6}code{background:#f3f4f6;padding:1px 4px;border-radius:3px}pre{background:#f3f4f6;padding:10px;overflow:auto}a{color:#0a58ca}'
$html = "<!DOCTYPE html>`n<html lang=`"en`"><head><meta charset=`"utf-8`"><meta name=`"viewport`" content=`"width=device-width,initial-scale=1`"><title>SRS v3.1 change log</title><style>$css</style></head><body><p><a href=`"./`">&larr; MomIQ</a></p>`n$body`n</body></html>"
[IO.File]::WriteAllText((Join-Path $dst 'srs-v3.1-change-log.html'), $html, (New-Object Text.UTF8Encoding $false))

Set-Location $repo
git add -A
if (git status --porcelain) {
  git commit -m 'Update MomIQ pages'
  git push
} else { Write-Host 'No changes.' }
