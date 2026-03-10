# Script de PowerShell para subir el proyecto a GitHub
# Ejecutar este script para automatizar el proceso

Write-Host "============================================" -ForegroundColor Cyan
Write-Host "  P2P To-Do List - Setup de GitHub" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

# Verificar si Git está instalado
Write-Host "► Verificando Git..." -ForegroundColor Yellow
try {
    $gitVersion = git --version
    Write-Host "  ✓ Git está instalado: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "  ✗ Git no está instalado" -ForegroundColor Red
    Write-Host "  Descarga Git desde: https://git-scm.com/download/win" -ForegroundColor Red
    exit
}

Write-Host ""

# Verificar configuración de Git
Write-Host "► Verificando configuración de Git..." -ForegroundColor Yellow
$gitUser = git config --global user.name
$gitEmail = git config --global user.email

if (-not $gitUser -or -not $gitEmail) {
    Write-Host "  ⚠ Git no está configurado" -ForegroundColor Yellow
    Write-Host ""
    $nombre = Read-Host "  Ingresa tu nombre"
    $email = Read-Host "  Ingresa tu email"
    
    git config --global user.name "$nombre"
    git config --global user.email "$email"
    
    Write-Host "  ✓ Git configurado exitosamente" -ForegroundColor Green
} else {
    Write-Host "  ✓ Usuario: $gitUser" -ForegroundColor Green
    Write-Host "  ✓ Email: $gitEmail" -ForegroundColor Green
}

Write-Host ""

# Verificar si ya es un repositorio Git
if (Test-Path ".git") {
    Write-Host "► Ya es un repositorio Git" -ForegroundColor Green
} else {
    Write-Host "► Inicializando repositorio Git..." -ForegroundColor Yellow
    git init
    Write-Host "  ✓ Repositorio inicializado" -ForegroundColor Green
}

Write-Host ""

# Agregar archivos
Write-Host "► Agregando archivos al repositorio..." -ForegroundColor Yellow
git add .
Write-Host "  ✓ Archivos agregados" -ForegroundColor Green

Write-Host ""

# Hacer commit
Write-Host "► Creando commit..." -ForegroundColor Yellow
$commitMessage = "Initial commit: P2P To-Do List con arquitectura SOLID y multi-usuario"
git commit -m "$commitMessage"
Write-Host "  ✓ Commit creado" -ForegroundColor Green

Write-Host ""
Write-Host "============================================" -ForegroundColor Cyan
Write-Host "  Ahora necesitas crear el repositorio" -ForegroundColor Cyan
Write-Host "  en GitHub" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. Ve a: https://github.com/new" -ForegroundColor White
Write-Host "2. Repository name: Practica3-P2P-Architecture" -ForegroundColor White
Write-Host "3. Description: To-Do List con arquitectura P2P y SOLID" -ForegroundColor White
Write-Host "4. Marca como Public" -ForegroundColor White
Write-Host "5. NO marques 'Initialize with README'" -ForegroundColor White
Write-Host "6. Click en 'Create repository'" -ForegroundColor White
Write-Host ""

$continuar = Read-Host "¿Ya creaste el repositorio en GitHub? (s/n)"

if ($continuar -eq 's' -or $continuar -eq 'S') {
    Write-Host ""
    $usuario = Read-Host "Ingresa tu nombre de usuario de GitHub"
    
    Write-Host ""
    Write-Host "► Conectando con GitHub..." -ForegroundColor Yellow
    
    # Verificar si ya existe el remote
    $remoteExists = git remote get-url origin 2>$null
    if ($remoteExists) {
        Write-Host "  ⚠ Remote 'origin' ya existe, actualizando..." -ForegroundColor Yellow
        git remote remove origin
    }
    
    git remote add origin "https://github.com/$usuario/Practica3-P2P-Architecture.git"
    git branch -M main
    
    Write-Host "  ✓ Repositorio conectado" -ForegroundColor Green
    Write-Host ""
    Write-Host "► Subiendo código a GitHub..." -ForegroundColor Yellow
    Write-Host "  (GitHub te pedirá autenticación)" -ForegroundColor Cyan
    Write-Host ""
    
    git push -u origin main
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        Write-Host "============================================" -ForegroundColor Green
        Write-Host "  ✓ ¡Código subido exitosamente!" -ForegroundColor Green
        Write-Host "============================================" -ForegroundColor Green
        Write-Host ""
        Write-Host "Ahora activa GitHub Pages:" -ForegroundColor White
        Write-Host "1. Ve a: https://github.com/$usuario/Practica3-P2P-Architecture/settings/pages" -ForegroundColor White
        Write-Host "2. En 'Source', selecciona: Deploy from a branch" -ForegroundColor White
        Write-Host "3. En 'Branch', selecciona: main y / (root)" -ForegroundColor White
        Write-Host "4. Click en 'Save'" -ForegroundColor White
        Write-Host "5. Espera 2-3 minutos" -ForegroundColor White
        Write-Host ""
        Write-Host "Tu app estará disponible en:" -ForegroundColor Cyan
        Write-Host "https://$usuario.github.io/Practica3-P2P-Architecture/login.html" -ForegroundColor Yellow
        Write-Host ""
    } else {
        Write-Host ""
        Write-Host "⚠ Hubo un problema al subir el código" -ForegroundColor Red
        Write-Host "Verifica tu autenticación de GitHub" -ForegroundColor Red
        Write-Host ""
        Write-Host "Necesitas un Personal Access Token:" -ForegroundColor Yellow
        Write-Host "1. Ve a: https://github.com/settings/tokens" -ForegroundColor White
        Write-Host "2. Generate new token (classic)" -ForegroundColor White
        Write-Host "3. Marca 'repo'" -ForegroundColor White
        Write-Host "4. Genera y copia el token" -ForegroundColor White
        Write-Host "5. Usa el token como contraseña cuando Git lo pida" -ForegroundColor White
    }
} else {
    Write-Host ""
    Write-Host "Cuando hayas creado el repositorio, ejecuta:" -ForegroundColor Yellow
    Write-Host "git remote add origin https://github.com/TU-USUARIO/Practica3-P2P-Architecture.git" -ForegroundColor White
    Write-Host "git branch -M main" -ForegroundColor White
    Write-Host "git push -u origin main" -ForegroundColor White
}

Write-Host ""
Write-Host "Presiona Enter para salir..." -ForegroundColor Gray
Read-Host
