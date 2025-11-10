# Script para iniciar Frontend y Backend simultaneamente
# Compensa tu Viaje - Dev Environment

Write-Host "Iniciando Compensa tu Viaje..." -ForegroundColor Green
Write-Host ""

# Verificar que las carpetas existen
if (-not (Test-Path ".\compensatuviajefront")) {
    Write-Host "Error: No se encuentra la carpeta compensatuviajefront" -ForegroundColor Red
    Write-Host "Asegurate de estar en la carpeta raiz del proyecto" -ForegroundColor Yellow
    exit 1
}

if (-not (Test-Path ".\compensatuviajeback")) {
    Write-Host "Error: No se encuentra la carpeta compensatuviajeback" -ForegroundColor Red
    Write-Host "Asegurate de estar en la carpeta raiz del proyecto" -ForegroundColor Yellow
    exit 1
}

Write-Host "Verificando dependencias..." -ForegroundColor Cyan

# Verificar node_modules del frontend
if (-not (Test-Path ".\compensatuviajefront\node_modules")) {
    Write-Host "Instalando dependencias del frontend..." -ForegroundColor Yellow
    Set-Location .\compensatuviajefront
    npm install
    Set-Location ..
}

# Verificar node_modules del backend
if (-not (Test-Path ".\compensatuviajeback\node_modules")) {
    Write-Host "Instalando dependencias del backend..." -ForegroundColor Yellow
    Set-Location .\compensatuviajeback
    npm install
    Set-Location ..
}

Write-Host ""
Write-Host "Dependencias verificadas" -ForegroundColor Green
Write-Host ""
Write-Host "Iniciando servidores..." -ForegroundColor Cyan
Write-Host ""
Write-Host "Frontend: http://localhost:3007" -ForegroundColor Blue
Write-Host "Backend:  http://localhost:3008" -ForegroundColor Blue
Write-Host ""
Write-Host "Presiona Ctrl+C para detener ambos servidores" -ForegroundColor Yellow
Write-Host ""

# Iniciar Backend en una nueva ventana de PowerShell
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\compensatuviajeback'; Write-Host 'Backend - Puerto 3001' -ForegroundColor Magenta; npm run dev"

# Esperar 3 segundos para que el backend inicie
Start-Sleep -Seconds 3

# Iniciar Frontend en una nueva ventana de PowerShell
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\compensatuviajefront'; Write-Host 'Frontend - Puerto 3000' -ForegroundColor Cyan; npm start"

Write-Host "Servidores iniciados en ventanas separadas" -ForegroundColor Green
Write-Host ""
Write-Host "Nota: Cierra las ventanas de PowerShell para detener los servidores" -ForegroundColor Yellow
