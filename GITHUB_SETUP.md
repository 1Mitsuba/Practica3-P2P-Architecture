# 📤 Guía Paso a Paso - Subir a GitHub

Esta guía te ayudará a subir tu proyecto a GitHub y activar GitHub Pages para compartirlo con tu compañera y docente.

## 📋 Requisitos Previos

- [ ] Tener Git instalado en tu PC
- [ ] Tener una cuenta de GitHub
- [ ] Tener el proyecto completo en tu computadora

## 🔍 Verificar Git

Abre PowerShell y verifica que tengas Git instalado:

```powershell
git --version
```

Si no tienes Git, descárgalo de: https://git-scm.com/download/win

## 📝 Paso 1: Configurar Git (Primera vez)

Si es tu primera vez usando Git, configura tu nombre y email:

```powershell
git config --global user.name "Tu Nombre"
git config --global user.email "tu-email@ejemplo.com"
```

## 📂 Paso 2: Inicializar Git en tu Proyecto

1. Abre PowerShell
2. Navega a tu proyecto:

```powershell
cd "d:\2026\Proyecto_Sistemas_II\Practica_3\Practica_3-4"
```

3. Inicializa Git:

```powershell
git init
```

4. Agrega todos los archivos:

```powershell
git add .
```

5. Haz tu primer commit:

```powershell
git commit -m "Initial commit: P2P To-Do List con arquitectura SOLID y multi-usuario"
```

## 🌐 Paso 3: Crear Repositorio en GitHub

1. **Ve a GitHub**: https://github.com
2. **Inicia sesión** con tu cuenta
3. **Click en el botón "+"** en la esquina superior derecha
4. **Selecciona "New repository"**
5. **Completa el formulario:**
   - **Repository name**: `Practica3-P2P-Architecture`
   - **Description**: `To-Do List con arquitectura P2P, principios SOLID y sistema multi-usuario`
   - **Visibilidad**: ✅ **Public** (importante para GitHub Pages)
   - **NO marcar** "Initialize with README" (ya tienes uno)
6. **Click en "Create repository"**

## 🔗 Paso 4: Conectar tu Proyecto Local con GitHub

GitHub te mostrará comandos para conectar tu repositorio. En PowerShell, ejecuta:

```powershell
# Reemplaza TU-USUARIO con tu nombre de usuario de GitHub
git remote add origin https://github.com/TU-USUARIO/Practica3-P2P-Architecture.git

# Configura la rama principal
git branch -M main

# Sube el código
git push -u origin main
```

**Ejemplo si tu usuario es "maria2026":**
```powershell
git remote add origin https://github.com/maria2026/Practica3-P2P-Architecture.git
git branch -M main
git push -u origin main
```

**⚠️ Primera vez:** GitHub te pedirá autenticarte. Usa tu usuario y un **Personal Access Token** (no tu contraseña normal).

### Crear Personal Access Token

1. GitHub → Settings (tu perfil)
2. Developer settings (abajo a la izquierda)
3. Personal access tokens → Tokens (classic)
4. Generate new token (classic)
5. Marca "repo" (acceso completo)
6. Generate token
7. **¡COPIA EL TOKEN!** (solo se muestra una vez)
8. Usa este token como contraseña cuando Git te lo pida

## 🚀 Paso 5: Activar GitHub Pages

1. **Ve a tu repositorio** en GitHub
2. **Click en "Settings"** (pestaña del repositorio)
3. **En el menú izquierdo**, busca **"Pages"**
4. **En "Source"**:
   - Selecciona: `Deploy from a branch`
5. **En "Branch"**:
   - Selecciona: `main`
   - Carpeta: `/ (root)`
6. **Click en "Save"**
7. **¡Listo!** Espera 2-3 minutos

## 🔗 Paso 6: Obtener el Link

1. Después de 2-3 minutos, **refresca la página de Settings → Pages**
2. Verás un mensaje verde: **"Your site is live at..."**
3. Tu link será algo como:
   ```
   https://TU-USUARIO.github.io/Practica3-P2P-Architecture/
   ```

## 📱 Paso 7: Compartir con tu Compañera/Docente

Comparte este link completo (con /login.html al final):

```
https://TU-USUARIO.github.io/Practica3-P2P-Architecture/login.html
```

**Ejemplo:**
```
https://maria2026.github.io/Practica3-P2P-Architecture/login.html
```

## 🧪 Paso 8: Probar la Sincronización P2P

### En tu laptop:
1. Abre el link
2. Login como: `maria` / `maria123`
3. Crea algunas tareas

### En la laptop de tu compañera:
1. Abre el mismo link
2. Login como: `maria` / `maria123` (mismo usuario)
3. **¡Verá las tareas aparecer en tiempo real!** ✨

### Demostrar usuarios diferentes:
1. Tú: Login como `maria`
2. Tu compañera: Login como `juan`
3. Cada una verá solo sus propias tareas
4. **¡Demuestra el aislamiento!** 👥

## 🔄 Actualizar el Repositorio (Si haces cambios)

Si modificas algo en tu código y quieres actualizarlo en GitHub:

```powershell
# Agregar cambios
git add .

# Hacer commit con mensaje descriptivo
git commit -m "Descripción de tus cambios"

# Subir a GitHub
git push
```

GitHub Pages se actualizará automáticamente en 1-2 minutos.

## ❓ Solución de Problemas

### Error: "remote origin already exists"
```powershell
git remote remove origin
git remote add origin https://github.com/TU-USUARIO/Practica3-P2P-Architecture.git
```

### Error: "Permission denied"
- Verifica tu Personal Access Token
- Asegúrate de usar el token, no tu contraseña

### La página no carga en GitHub Pages
- Espera 3-5 minutos
- Verifica que el repositorio sea **Public**
- Verifica que GitHub Pages esté en rama `main` y carpeta `/root`

### No se sincroniza entre dispositivos
- Verifica que ambos usen el **mismo usuario**
- Abre la consola del navegador (F12) para ver errores
- Verifica conexión a internet

## 📋 Checklist Final

- [ ] Código subido a GitHub correctamente
- [ ] Repositorio es **Public**
- [ ] GitHub Pages está activado
- [ ] El link funciona: `https://TU-USUARIO.github.io/Practica3-P2P-Architecture/login.html`
- [ ] Probado en tu dispositivo
- [ ] Compartido con compañera/docente
- [ ] Sincronización P2P funciona

## 🎉 ¡Listo!

Tu proyecto está en la nube y listo para demostrar la arquitectura P2P en tiempo real.

### Links importantes:
- **GitHub Repo**: `https://github.com/TU-USUARIO/Practica3-P2P-Architecture`
- **App en vivo**: `https://TU-USUARIO.github.io/Practica3-P2P-Architecture/login.html`
- **Documentación**: El README.md se verá automáticamente en GitHub

---

**💡 Tip**: Marca este archivo para referencia futura cuando necesites subir otros proyectos.
