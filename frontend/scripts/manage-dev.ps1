<#
.SYNOPSIS
  AlphaFlask Next.js Development Server Manager & Lifecycle Utility
.DESCRIPTION
  Provides safe, predictable management of the Next.js development server on port 3001.
  Prevents duplicate process conflicts, detects build-artifact desynchronization,
  and offers non-destructive recovery.
.PARAMETER Action
  The action to perform: status, start, stop, restart, clean, or build.
#>

param (
    [ValidateSet('status', 'start', 'stop', 'restart', 'clean', 'build')]
    [string]$Action = 'status'
)

$ErrorActionPreference = 'Stop'
$Port = 3001
$FrontendDir = "C:\AlphaFlask\frontend"

# Ensure executing within the frontend directory
if ((Get-Location).Path -ne $FrontendDir) {
    if (Test-Path $FrontendDir) {
        Set-Location $FrontendDir
    } else {
        Write-Error "Cannot locate frontend directory at $FrontendDir"
        exit 1
    }
}

function Get-PortProcess {
    param([int]$TargetPort)
    $connection = Get-NetTCPConnection -LocalPort $TargetPort -State Listen -ErrorAction SilentlyContinue
    if ($connection) {
        $procId = $connection.OwningProcess | Select-Object -First 1
        $proc = Get-Process -Id $procId -ErrorAction SilentlyContinue
        $cim = Get-CimInstance Win32_Process -Filter "ProcessId = $procId" -ErrorAction SilentlyContinue
        return [PSCustomObject]@{
            ProcessId       = $procId
            Name            = $proc.Name
            CommandLine     = $cim.CommandLine
            ParentProcessId = $cim.ParentProcessId
            IsAlphaFlask    = ($cim.CommandLine -like "*AlphaFlask*")
        }
    }
    return $null
}

function Stop-AlphaFlaskServer {
    $proc = Get-PortProcess -TargetPort $Port
    if ($null -eq $proc) {
        Write-Host "[OK] Port $Port is currently idle. No active server to stop." -ForegroundColor Green
        return
    }

    if (-not $proc.IsAlphaFlask) {
        Write-Warning "[ALERT] Port $Port is occupied by an external process ($($proc.Name), PID=$($proc.ProcessId)). Refusing to terminate."
        return
    }

    Write-Host "[STOP] Stopping AlphaFlask development process (PID=$($proc.ProcessId))..." -ForegroundColor Yellow
    # Terminate child process and parent node process if applicable
    if ($proc.ParentProcessId) {
        $parentCim = Get-CimInstance Win32_Process -Filter "ProcessId = $($proc.ParentProcessId)" -ErrorAction SilentlyContinue
        if ($parentCim -and $parentCim.CommandLine -like "*next*") {
            Stop-Process -Id $proc.ParentProcessId -ErrorAction SilentlyContinue
        }
    }
    Stop-Process -Id $proc.ProcessId -Force -ErrorAction SilentlyContinue

    Start-Sleep -Milliseconds 800
    $remaining = Get-PortProcess -TargetPort $Port
    if ($null -eq $remaining) {
        Write-Host "[OK] Port $Port successfully released." -ForegroundColor Green
    } else {
        Write-Warning "[WARN] Process $($remaining.ProcessId) still appears bound to port $Port."
    }
}

function Clean-BuildArtifacts {
    $nextDir = Join-Path $FrontendDir ".next"
    if (Test-Path $nextDir) {
        Write-Host "[CLEAN] Removing stale generated artifacts at $nextDir..." -ForegroundColor Yellow
        Remove-Item -Path $nextDir -Recurse -Force -ErrorAction SilentlyContinue
        Start-Sleep -Milliseconds 500
        if (-not (Test-Path $nextDir)) {
            Write-Host "[OK] .next directory cleaned successfully." -ForegroundColor Green
        } else {
            Write-Warning "[WARN] Some files in .next could not be removed. Ensure no node processes are holding files."
        }
    } else {
        Write-Host "[OK] No .next directory found. State is already clean." -ForegroundColor Green
    }
}

function Test-ArtifactDesync {
    $nextDir = Join-Path $FrontendDir ".next"
    $buildId = Join-Path $nextDir "BUILD_ID"
    $buildManifest = Join-Path $nextDir "build-manifest.json"
    
    # 1. Next.js creates BUILD_ID strictly on production builds ('next build'). Dev mode never creates it.
    if (Test-Path $buildId) {
        return $true
    }

    # 2. In dev mode, build-manifest.json contains 'static/development/'. If missing, it's a production artifact.
    if (Test-Path $buildManifest) {
        $manifestContent = Get-Content -Path $buildManifest -Raw -ErrorAction SilentlyContinue
        if ($manifestContent -and ($manifestContent -notlike "*static/development*")) {
            return $true
        }
    }

    return $false
}

switch ($Action) {
    'status' {
        Write-Host "=== AlphaFlask Dev Server Status ===" -ForegroundColor Cyan
        $proc = Get-PortProcess -TargetPort $Port
        if ($proc) {
            Write-Host "Port ${Port}: BUSY" -ForegroundColor Yellow
            Write-Host "  PID:         $($proc.ProcessId)"
            Write-Host "  Process:     $($proc.Name)"
            Write-Host "  AlphaFlask:  $($proc.IsAlphaFlask)"
            Write-Host "  CommandLine: $($proc.CommandLine)"
            if (Test-ArtifactDesync) {
                Write-Warning "  [DESYNC DETECTED] .next contains production artifacts that will conflict with next dev."
            }
        } else {
            Write-Host "Port ${Port}: IDLE (Available for next dev)" -ForegroundColor Green
        }
    }

    'stop' {
        Stop-AlphaFlaskServer
    }

    'clean' {
        Stop-AlphaFlaskServer
        Clean-BuildArtifacts
    }

    'start' {
        $proc = Get-PortProcess -TargetPort $Port
        if ($proc) {
            if ($proc.IsAlphaFlask) {
                if (Test-ArtifactDesync) {
                    Write-Host "[AUTO-RECOVERY] Detected production build artifacts in .next while server is active (PID=$($proc.ProcessId)). Restarting with clean cache..." -ForegroundColor Yellow
                    Stop-AlphaFlaskServer
                    Clean-BuildArtifacts
                } else {
                    Write-Host "[INFO] AlphaFlask server is already running on port $Port (PID=$($proc.ProcessId))." -ForegroundColor Cyan
                    Write-Host "       Navigate to http://localhost:$Port or run 'manage-dev.ps1 -Action restart' to restart."
                    exit 0
                }
            } else {
                Write-Error "[CONFLICT] Port $Port is occupied by an external process ($($proc.Name), PID=$($proc.ProcessId)). Cannot start server."
                exit 1
            }
        }

        # Check for build artifact collision
        if (Test-ArtifactDesync) {
            Write-Host "[AUTO-RECOVERY] Detected production build artifacts in .next. Cleaning before starting development server..." -ForegroundColor Yellow
            Clean-BuildArtifacts
        }

        Write-Host "[START] Launching Next.js development server on port $Port..." -ForegroundColor Green
        & npm run dev
    }

    'restart' {
        Write-Host "[RESTART] Initiating graceful server restart..." -ForegroundColor Cyan
        Stop-AlphaFlaskServer
        Clean-BuildArtifacts
        Write-Host "[START] Launching fresh Next.js dev server on port $Port..." -ForegroundColor Green
        & npm run dev
    }

    'build' {
        $proc = Get-PortProcess -TargetPort $Port
        if ($proc -and $proc.IsAlphaFlask) {
            Write-Host "[SAFE-BUILD] Stopping active dev server before production build to avoid .next chunk corruption..." -ForegroundColor Yellow
            Stop-AlphaFlaskServer
        }
        Write-Host "[BUILD] Executing production build..." -ForegroundColor Cyan
        & npm run build
    }
}
