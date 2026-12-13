# 数据库与媒体文件备份脚本
#
# 用法：
#   powershell -ExecutionPolicy Bypass -File scripts/backup-db.ps1
#   powershell -File scripts/backup-db.ps1 -Keep 30
#
# 说明：
#   - 从项目根目录 .env 读取 DATABASE_URI，导出 PostgreSQL 自定义格式备份
#   - 同时打包 public/media 下的上传文件
#   - 默认保留最近 14 份，更早的自动清理
#   - 生产环境（Linux）对应脚本在 A-2 阶段提供，逻辑一致

param(
  [string]$OutDir = (Join-Path $PSScriptRoot "..\backups"),
  [int]$Keep = 14
)

$ErrorActionPreference = "Stop"

$root = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$envFile = Join-Path $root ".env"

if (-not (Test-Path $envFile)) {
  Write-Error "未找到 .env 文件：$envFile"
}

$line = Get-Content $envFile | Where-Object { $_ -match '^\s*DATABASE_URI\s*=' } | Select-Object -First 1
if (-not $line) {
  Write-Error ".env 中缺少 DATABASE_URI"
}

$uri = ($line -replace '^\s*DATABASE_URI\s*=\s*', '').Trim().Trim('"').Trim("'")
if ($uri -notmatch '^postgres(?:ql)?://(?:([^:@/]+)(?::([^@/]*))?@)?([^:/]+):(\d+)/([^?]+)') {
  Write-Error "无法解析 DATABASE_URI：$uri"
}

$dbUser = $Matches[1]
$dbHost = $Matches[3]
$dbPort = $Matches[4]
$dbName = $Matches[5]

$pgDump = (Get-Command pg_dump -ErrorAction SilentlyContinue).Source
if (-not $pgDump) {
  $candidate = Get-ChildItem "C:\Program Files\PostgreSQL\*\bin\pg_dump.exe" -ErrorAction SilentlyContinue |
    Sort-Object FullName -Descending |
    Select-Object -First 1
  if (-not $candidate) {
    Write-Error "未找到 pg_dump，请将 PostgreSQL bin 目录加入 PATH"
  }
  $pgDump = $candidate.FullName
}

New-Item -ItemType Directory -Force -Path $OutDir | Out-Null
$stamp = Get-Date -Format "yyyyMMdd_HHmmss"
$dumpFile = Join-Path $OutDir "ccpi_db_$stamp.dump"
$mediaFile = Join-Path $OutDir "ccpi_media_$stamp.zip"

Write-Host "[backup] 导出数据库 $dbName@$dbHost`:$dbPort ..."
& $pgDump -U $dbUser -h $dbHost -p $dbPort -d $dbName -F c -f $dumpFile
if ($LASTEXITCODE -ne 0) {
  Write-Error "pg_dump 失败，退出码 $LASTEXITCODE"
}
$dumpMb = [math]::Round((Get-Item $dumpFile).Length / 1MB, 2)
Write-Host "[backup] 数据库完成：$dumpFile ($dumpMb MB)"

$mediaDir = Join-Path $root "public\media"
if (Test-Path $mediaDir) {
  Write-Host "[backup] 打包媒体文件 $mediaDir ..."
  Compress-Archive -Path (Join-Path $mediaDir "*") -DestinationPath $mediaFile -Force
  $mediaMb = [math]::Round((Get-Item $mediaFile).Length / 1MB, 2)
  Write-Host "[backup] 媒体完成：$mediaFile ($mediaMb MB)"
} else {
  Write-Host "[backup] 未发现 public/media，跳过媒体备份"
}

$old = Get-ChildItem $OutDir -File |
  Where-Object { $_.Name -match '^ccpi_(db|media)_' } |
  Sort-Object LastWriteTime -Descending |
  Select-Object -Skip ($Keep * 2)
foreach ($file in $old) {
  Remove-Item $file.FullName -Force
  Write-Host "[backup] 清理旧备份：$($file.Name)"
}

Write-Host "[backup] 完成，输出目录：$OutDir"
