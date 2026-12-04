$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
if (-not (Test-Path (Join-Path $root 'artwork.html'))) {
    Write-Host 'ERROR: artwork.html is not in this folder.' -ForegroundColor Red
    Write-Host 'Put this script in the same folder as the artwork.html served by localhost:3000.'
    Read-Host 'Press Enter to exit'
    exit 1
}
Add-Type -AssemblyName System.Windows.Forms
$dialog = New-Object System.Windows.Forms.OpenFileDialog
$dialog.Title = 'Select AroundByte Artwork Editor Patch ZIP'
$dialog.Filter = 'ZIP files (*.zip)|*.zip'
$dialog.Multiselect = $false
if ($dialog.ShowDialog() -ne [System.Windows.Forms.DialogResult]::OK) { exit }
$zip = $dialog.FileName
$stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$backup = Join-Path $root ("backup-artwork-editor-repair-" + $stamp)
New-Item -ItemType Directory -Path $backup -Force | Out-Null
$targets = @(
  'artwork.html',
  'assets/css/artwork-editor.css',
  'assets/js/artwork-editor.js',
  'assets/images/artworks/olive-branch-study.svg',
  'assets/images/artworks/drift-fields.svg',
  'assets/images/artworks/prism-lines.svg',
  'assets/images/artworks/line-bloom.svg',
  'assets/images/artworks/dune-horizon.svg',
  'assets/images/artworks/sunburst-medallion.svg'
)
foreach ($rel in $targets) {
  $src = Join-Path $root $rel
  if (Test-Path $src) {
    $dest = Join-Path $backup $rel
    New-Item -ItemType Directory -Path (Split-Path -Parent $dest) -Force | Out-Null
    Copy-Item -LiteralPath $src -Destination $dest -Force
  }
}
$temp = Join-Path $env:TEMP ('artwork-patch-' + [guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $temp -Force | Out-Null
try {
  Expand-Archive -LiteralPath $zip -DestinationPath $temp -Force
  foreach ($rel in $targets) {
    $from = Join-Path $temp $rel
    if (-not (Test-Path $from)) { throw "Patch is missing: $rel" }
    $to = Join-Path $root $rel
    New-Item -ItemType Directory -Path (Split-Path -Parent $to) -Force | Out-Null
    Copy-Item -LiteralPath $from -Destination $to -Force
  }
  $checks = @('assets/css/artwork-editor.css','assets/js/artwork-editor.js')
  foreach ($rel in $checks) {
    if (-not (Test-Path (Join-Path $root $rel))) { throw "File not installed: $rel" }
  }
  Write-Host ''
  Write-Host 'Artwork editor repair completed.' -ForegroundColor Green
  Write-Host "Installed into: $root"
  Write-Host "Backup saved: $backup"
  Write-Host 'Now refresh http://localhost:3000/artwork with Ctrl+F5.'
} catch {
  Write-Host ('FAILED: ' + $_.Exception.Message) -ForegroundColor Red
  Write-Host "Backup is available at: $backup"
} finally {
  Remove-Item -LiteralPath $temp -Recurse -Force -ErrorAction SilentlyContinue
  Read-Host 'Press Enter to close'
}
