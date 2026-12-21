param(
    [string]$Server = $env:CONTABO_SERVER,
    [string]$RemoteDir = "/opt/apps/solidwin-web",
    [string]$AppName = "solidwin-web",
    [int]$HostPort = 3300
)

$ErrorActionPreference = "Stop"

if ([string]::IsNullOrWhiteSpace($Server)) {
    Write-Error "Please specify -Server root@<CONTABO_IP> or set `$env:CONTABO_SERVER."
    exit 1
}

$ArchiveName = "$AppName-deploy.tar.gz"
$LocalArchive = Join-Path $env:TEMP $ArchiveName
$LocalEnvProd = Join-Path $PSScriptRoot ".env.production"

try {
    Write-Host "==> Packaging $AppName..." -ForegroundColor Cyan
    tar --exclude=node_modules --exclude=.next --exclude=.git --exclude=.env.local --exclude=scratch --exclude=coverage -czf $LocalArchive -C $PSScriptRoot .
    if ($LASTEXITCODE -ne 0) { throw "tar failed with exit code $LASTEXITCODE" }

    Write-Host "==> Uploading archive to $Server..." -ForegroundColor Cyan
    scp $LocalArchive "${Server}:/tmp/$ArchiveName"
    if ($LASTEXITCODE -ne 0) { throw "scp archive failed with exit code $LASTEXITCODE" }

    $HasLocalEnv = Test-Path $LocalEnvProd
    if ($HasLocalEnv) {
        Write-Host "==> Uploading .env.production to $RemoteDir/.env..." -ForegroundColor Cyan
        ssh $Server "mkdir -p '$RemoteDir'"
        scp $LocalEnvProd "${Server}:$RemoteDir/.env"
        if ($LASTEXITCODE -ne 0) { throw "scp .env.production failed with exit code $LASTEXITCODE" }
    }

    Write-Host "==> Building and deploying $AppName on $Server..." -ForegroundColor Cyan
    $RemoteScript = @"
set -euo pipefail
mkdir -p "$RemoteDir"
tar -xzf "/tmp/$ArchiveName" -C "$RemoteDir"
rm -f "/tmp/$ArchiveName"

if [ ! -f "$RemoteDir/.env" ]; then
  echo "ERROR: $RemoteDir/.env not found. Create .env.production locally or $RemoteDir/.env on the server." >&2
  exit 1
fi

sed -i 's/\r$//' "$RemoteDir/.env"

# Pass NEXT_PUBLIC_* variables as Docker build args
BUILD_ARGS=""
while IFS= read -r line || [ -n "`$line" ]; do
  case "`$line" in
    \#*|"") continue ;;
    NEXT_PUBLIC_*)
      key="`${line%%=*}"
      val="`${line#*=}"
      BUILD_ARGS="`$BUILD_ARGS --build-arg `$key=`$val"
      ;;
  esac
done < "$RemoteDir/.env"

cd "$RemoteDir"
# shellcheck disable=SC2086
docker build `$BUILD_ARGS -t "${AppName}:latest" .

docker rm -f "$AppName" 2>/dev/null || true
docker run -d \
  --name "$AppName" \
  --restart unless-stopped \
  --env-file "$RemoteDir/.env" \
  -p "127.0.0.1:${HostPort}:3000" \
  "${AppName}:latest"

docker image prune -f >/dev/null 2>&1 || true
echo "==> $AppName deployed on 127.0.0.1:$HostPort"
"@

    $RemoteScript = $RemoteScript -replace "`r`n", "`n"
    $RemoteScript | ssh $Server "bash -s"
    if ($LASTEXITCODE -ne 0) { throw "Remote deploy failed with exit code $LASTEXITCODE" }

    Write-Host "==> Done! $AppName is running on ${Server} (127.0.0.1:$HostPort)." -ForegroundColor Green
}
finally {
    if (Test-Path $LocalArchive) {
        Remove-Item $LocalArchive -Force
    }
}
