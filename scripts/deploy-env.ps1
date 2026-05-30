# Automates uploading local .env.local variables to Vercel and triggers a clean build.

$envFile = Join-Path $PSScriptRoot "../.env.local"
$scratchDir = Join-Path $PSScriptRoot "../scratch"
$tempFile = Join-Path $scratchDir "temp_val.txt"

if (-not (Test-Path $envFile)) {
    Write-Error "Error: .env.local file not found at $envFile"
    exit 1
}

if (-not (Test-Path $scratchDir)) {
    New-Item -ItemType Directory -Path $scratchDir -Force | Out-Null
}

$envs = @("production", "preview", "development")

Write-Host "Reading environment variables from $envFile..."
$lines = Get-Content $envFile

foreach ($line in $lines) {
    $trimmed = $line.Trim()
    if ($trimmed -and -not $trimmed.StartsWith("#")) {
        $parts = $trimmed.Split("=", 2)
        if ($parts.Length -eq 2) {
            $name = $parts[0].Trim()
            $value = $parts[1].Trim()

            Write-Host "Setting $name in Vercel..."
            
            # Write value exactly to temp file with no newlines
            [System.IO.File]::WriteAllText($tempFile, $value)

            foreach ($env in $envs) {
                Write-Host "  -> Adding to $env..."
                cmd.exe /c "vercel env add $name $env --force -y < `"$tempFile`""
            }
        }
    }
}

# Clean up temp file
if (Test-Path $tempFile) {
    Remove-Item $tempFile -Force
}

Write-Host "`nAll environment variables successfully added to Vercel!"
Write-Host "Triggering a clean production deployment..."
vercel --prod --yes
