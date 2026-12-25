<#
.SYNOPSIS
Generates a Google Play Upload Keystore (upload-keystore.jks) and android/keystore.properties.
Requires JDK keytool (included with Android Studio or Temurin JDK 21).
#>
param(
    [string]$KeyAlias = "micronation-upload",
    [string]$DName = "CN=Micro-Nation Chaos, OU=Games, O=Micro-Nation Studio, L=City, S=State, C=US"
)

$ErrorActionPreference = "Stop"

$KeytoolPath = $null
$KeytoolCmd = Get-Command keytool -ErrorAction SilentlyContinue
if ($KeytoolCmd) {
    $KeytoolPath = $KeytoolCmd.Source
} else {
    $CandidatePaths = @(
        "C:\Program Files\Android\Android Studio\jbr\bin\keytool.exe"
    )
    $LocalJdk = Get-ChildItem "$env:LOCALAPPDATA\Programs\EclipseAdoptium\jdk-*\bin\keytool.exe" -ErrorAction SilentlyContinue | Select-Object -First 1
    if ($LocalJdk) { $CandidatePaths = @($LocalJdk.FullName) + $CandidatePaths }

    $Found = $CandidatePaths | Where-Object { Test-Path $_ } | Select-Object -First 1
    if ($Found) {
        $KeytoolPath = $Found
    } else {
        Write-Error "keytool not found. Install Android Studio or JDK 21 (Eclipse Temurin) and re-run."
    }
}

$AndroidDir = Resolve-Path (Join-Path $PSScriptRoot "..\android")
$KeystorePath = Join-Path $AndroidDir "upload-keystore.jks"
$PropsPath = Join-Path $AndroidDir "keystore.properties"

if (Test-Path $KeystorePath) {
    Write-Error "Keystore already exists at $KeystorePath. Back it up before replacing."
}

$StorePassSecure = Read-Host "Enter a strong keystore password (min 6 chars)" -AsSecureString
$BSTR = [System.Runtime.InteropServices.Marshal]::SecureStringToBSTR($StorePassSecure)
$StorePass = [System.Runtime.InteropServices.Marshal]::PtrToStringAuto($BSTR)
[System.Runtime.InteropServices.Marshal]::ZeroFreeBSTR($BSTR)

if ($StorePass.Length -lt 6) {
    Write-Error "Password must be at least 6 characters."
}

& $KeytoolPath -genkeypair `
    -v `
    -keystore $KeystorePath `
    -storetype PKCS12 `
    -keyalg RSA `
    -keysize 2048 `
    -validity 10000 `
    -alias $KeyAlias `
    -storepass $StorePass `
    -keypass $StorePass `
    -dname $DName

if ($LASTEXITCODE -ne 0) {
    Write-Error "keytool failed with exit code $LASTEXITCODE."
}

$PropsContent = @"
storeFile=upload-keystore.jks
storePassword=$StorePass
keyAlias=$KeyAlias
keyPassword=$StorePass
"@
[System.IO.File]::WriteAllText($PropsPath, $PropsContent + [Environment]::NewLine, (New-Object System.Text.UTF8Encoding($false)))

Write-Host ""
Write-Host "SUCCESS! Created:" -ForegroundColor Green
Write-Host "  - $KeystorePath"
Write-Host "  - $PropsPath (gitignored)"
Write-Host ""
Write-Host "IMPORTANT: Back up upload-keystore.jks and your password in a password manager!" -ForegroundColor Yellow
Write-Host "Now run: npm run android:release"
