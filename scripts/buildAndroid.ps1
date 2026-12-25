param(
    [ValidateSet("debug", "release")]
    [string]$Mode = "release",
    [string]$VersionCode = "",
    [string]$VersionName = ""
)

$ErrorActionPreference = "Stop"
$RootDir = Resolve-Path (Join-Path $PSScriptRoot "..")

# Auto-detect JDK 21 if JAVA_HOME is not set
if (-not $env:JAVA_HOME -or -not (Test-Path (Join-Path $env:JAVA_HOME "bin\java.exe"))) {
    $LocalJdk = Get-ChildItem "$env:LOCALAPPDATA\Programs\EclipseAdoptium\jdk-*" -Directory -ErrorAction SilentlyContinue | Sort-Object Name -Descending | Select-Object -First 1
    if ($LocalJdk) {
        $env:JAVA_HOME = $LocalJdk.FullName
    } elseif (Test-Path "C:\Program Files\Android\Android Studio\jbr\bin\java.exe") {
        $env:JAVA_HOME = "C:\Program Files\Android\Android Studio\jbr"
    } else {
        Write-Error "JDK 21 not found. Set JAVA_HOME or install Android Studio / Temurin JDK 21."
    }
}

# Auto-detect Android SDK if ANDROID_HOME is not set
if (-not $env:ANDROID_HOME -or -not (Test-Path $env:ANDROID_HOME)) {
    $DefaultSdk = Join-Path $env:LOCALAPPDATA "Android\Sdk"
    if (Test-Path $DefaultSdk) {
        $env:ANDROID_HOME = $DefaultSdk
    } else {
        Write-Error "Android SDK not found. Set ANDROID_HOME or run 'android sdk install platforms/android-37.0 build-tools/37.0.0'."
    }
}

if (-not $env:GRADLE_OPTS) {
    $env:GRADLE_OPTS = "-Djavax.net.ssl.trustStoreType=Windows-ROOT"
}

Push-Location $RootDir
try {
    Write-Host "1/3 Building web bundle..." -ForegroundColor Cyan
    node scripts/buildWeb.js
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

    Write-Host "2/3 Syncing Capacitor Android assets..." -ForegroundColor Cyan
    npx.cmd cap sync android

    $GradleTask = if ($Mode -eq "release") { "bundleRelease" } else { "assembleDebug" }
    $GradleArgs = @($GradleTask)
    if ($VersionCode) { $GradleArgs += "-PVERSION_CODE=$VersionCode" }
    if ($VersionName) { $GradleArgs += "-PVERSION_NAME=$VersionName" }

    Write-Host "3/3 Running Gradle $GradleTask (JAVA_HOME=$env:JAVA_HOME)..." -ForegroundColor Cyan
    Set-Location (Join-Path $RootDir "android")
    & .\gradlew.bat @GradleArgs
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

    if ($Mode -eq "release") {
        $OutFile = Join-Path $RootDir "android\app\build\outputs\bundle\release\app-release.aab"
        Write-Host ""
        Write-Host "Built Play Store App Bundle: $OutFile" -ForegroundColor Green
        if (-not (Test-Path (Join-Path $RootDir "android\keystore.properties"))) {
            Write-Host "NOTE: This .aab is unsigned. Run scripts\generateKeystore.ps1 once before uploading to Google Play Console." -ForegroundColor Yellow
        }
    } else {
        $OutFile = Join-Path $RootDir "android\app\build\outputs\apk\debug\app-debug.apk"
        Write-Host ""
        Write-Host "Built Debug APK: $OutFile" -ForegroundColor Green
    }
} finally {
    Pop-Location
}
