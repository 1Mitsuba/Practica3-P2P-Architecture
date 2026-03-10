# 📝 P2P To-Do List con Supabase

Aplicación de lista de tareas implementando una arquitectura **Peer-to-Peer (P2P)** con sincronización en tiempo real usando Supabase.

## 🎯 Características

- 🔐 Sistema de autenticación con usuarios predefinidos
- ✅ Arquitectura P2P con sincronización en tiempo real
- 🌐 **TODOS los usuarios ven TODAS las tareas** (lista compartida)
- 🔄 Cuando varios usuarios están conectados, ven los cambios en tiempo real
- 📱 Interfaz responsive y moderna
- 🎨 Código limpio siguiendo principios SOLID
- 🏗️ Patrón Repository para acceso a datos
- 🔌 Inyección de dependencias
- 🌐 Sin servidor central - cada cliente es un peer

## 👥 Usuarios de Prueba

La aplicación incluye 3 usuarios predeterminados para demostración:

| Usuario | Contraseña | Avatar | Descripción |
|---------|-----------|--------|-------------|
| `maria` | `maria123` | 👩‍💻 | María García |
| `juan` | `juan123` | 👨‍💼 | Juan Pérez |
| `admin` | `admin123` | 👨‍🎓 | Administrador |

**Nota:** Todos los usuarios ven las mismas tareas. Esto permite demostrar la sincronización P2P en tiempo real cuando múltiples personas están usando la aplicación simultáneamente.

## 🚀 Instalación y Uso

### Opción 1: Clonar desde GitHub (Recomendado)

```bash
# Clonar el repositorio
git clone https://github.com/[tu-usuario]/Practica3-P2P-Architecture.git

# Entrar al directorio
cd Practica3-P2P-Architecture

# Abrir con Live Server o servidor HTTP
```

### Opción 2: Servidor Local con Python

```bash
# En PowerShell, dentro de la carpeta del proyecto
python -m http.server 8000

# Abrir en el navegador
# http://localhost:8000
```

### Opción 3: Live Server (VS Code)

1. Instala la extensión "Live Server" en VS Code
2. Click derecho en `login.html`
3. Selecciona "Open with Live Server"

## 🧪 Probar la Arquitectura P2P

### Demo en Una Misma PC

1. Abre el navegador y accede a la aplicación
2. Inicia sesión con cualquier usuario (ej: `maria` / `maria123`)
3. Crea algunas tareas
4. Abre una ventana de incógnito o otro navegador
5. Inicia sesión con **cualquier usuario** (`maria`, `juan`, o `admin`)
6. ¡Verás TODAS las tareas de todos! ✨
7. Crea una tarea en una ventana → aparece instantáneamente en la otra

### Demo en Diferentes Dispositivos (Compañera/Docente) 🎯

**Esta es la demo principal para mostrar P2P:**

1. **Sube el proyecto a GitHub** (ver instrucciones abajo)
2. **Activa GitHub Pages** para hospedar la app
3. **Comparte el link** con tu compañera/docente
4. **Tú** inicias sesión con `maria` en tu laptop
5. **Tu compañera/docente** inicia sesión con `juan` (o cualquier usuario) en su laptop
6. Uno crea una tarea → El otro la ve **instantáneamente** en su pantalla ⚡
7. Ambos pueden agregar/completar/eliminar tareas → cambios en tiempo real para ambos
8. ¡Demostración exitosa de sincronización P2P entre diferentes dispositivos! 🎉

**Puntos clave para la demostración:**
- ✅ TODOS los usuarios ven TODAS las tareas (lista compartida)
- ✅ Cambios en tiempo real entre dispositivos diferentes
- ✅ No importa qué usuario uses, todos ven lo mismo
- ✅ Demuestra que la arquitectura P2P funciona a través de Internet

## 📤 Subir a GitHub

### Paso 1: Inicializar Git

```bash
cd Practica3-P2P-Architecture
git init
git add .
git commit -m "Initial commit: P2P To-Do List con arquitectura SOLID"
```

### Paso 2: Crear Repositorio en GitHub

1. Ve a https://github.com/new
2. Nombre: `Practica3-P2P-Architecture`
3. Descripción: "To-Do List con arquitectura P2P y principios SOLID"
4. Público
5. Click en "Create repository"

### Paso 3: Subir el Código

```bash
git remote add origin https://github.com/[TU-USUARIO]/Practica3-P2P-Architecture.git
git branch -M main
git push -u origin main
```

### Paso 4: Activar GitHub Pages

1. Ve a tu repositorio en GitHub
2. Settings → Pages
3. Source: "Deploy from a branch"
4. Branch: `main` → carpeta: `/ (root)`
5. Save
6. Espera 2-3 minutos
7. Tu app estará disponible en:
   ```
   https://[TU-USUARIO].github.io/Practica3-P2P-Architecture/
   ```

### Paso 5: Compartir

Comparte el link de GitHub Pages con tu compañera y docente:
```
https://[TU-USUARIO].github.io/Practica3-P2P-Architecture/login.html
```

## 🏛️ Arquitectura

### Arquitectura P2P Multi-Usuario

En esta implementación, cada cliente es un **peer** que se conecta al mismo usuario:

```
┌─────────────────────────────────────────────────────────┐
│                    USUARIO: MARIA                        │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  Laptop María          Tablet María          Phone María│
│  ┌──────────┐         ┌──────────┐         ┌──────────┐│
│  │  Peer 1  │         │  Peer 2  │         │  Peer 3  ││
│  └────┬─────┘         └────┬─────┘         └────┬─────┘│
│       │                    │                     │      │
│       └────────────────────┼─────────────────────┘      │
└────────────────────────────┼──────────────────────────────┘
                             │
                    ┌────────▼────────┐
                    │    Supabase     │
                    │   (Realtime)    │
                    └────────┬────────┘
                             │
┌────────────────────────────┼──────────────────────────────┐
│                    USUARIO: JUAN                          │
├────────────────────────────┼──────────────────────────────┤
│       │                    │                     │        │
│  ┌────┴─────┐         ┌────┴─────┐         ┌────┴─────┐ │
│  │  Peer 1  │         │  Peer 2  │         │  Peer 3  │ │
│  └──────────┘         └──────────┘         └──────────┘ │
│  Laptop Juan          Desktop Juan         Phone Juan    │
│                                                           │
└───────────────────────────────────────────────────────────┘
```

**Características clave:**
- ✅ Cada usuario ve solo sus tareas
- ✅ Sincronización en tiempo real entre peers del mismo usuario
- ✅ No hay interferencia entre usuarios diferentes
- ✅ Sin modificar estructura de BD (usa prefijos en títulos)

### Principios SOLID Aplicados

#### 1. **Single Responsibility Principle (SRP)**
Cada clase tiene una única responsabilidad:
- `SupabaseConfig`: Configuración de Supabase
- `SupabaseTodoRepository`: Acceso a datos
- `TodoService`: Lógica de negocio
- `LocalAuthService`: Autenticación de usuarios
- `SupabaseRealtimeService`: Sincronización P2P
- `TodoController`: Coordinación UI-Servicios

#### 2. **Open/Closed Principle (OCP)**
Las clases están abiertas para extensión pero cerradas para modificación:
- Interfaces definen contratos
- Nuevas implementaciones sin modificar código existente

#### 3. **Liskov Substitution Principle (LSP)**
Las implementaciones pueden sustituirse por sus abstracciones:
- `SupabaseTodoRepository` implementa `ITodoRepository`
- `LocalAuthService` implementa `IAuthService`

#### 4. **Interface Segregation Principle (ISP)**
Interfaces específicas y cohesivas:
- `ITodoRepository`: Operaciones de datos
- `ITodoService`: Lógica de negocio
- `IAuthService`: Autenticación
- `IRealtimeService`: Sincronización P2P

#### 5. **Dependency Inversion Principle (DIP)**
Dependencias mediante abstracciones:
- `TodoService` depende de `ITodoRepository`
- `TodoController` depende de `ITodoService` y `IRealtimeService`
- Inyección de dependencias en constructores

## 📁 Estructura del Proyecto

```
Practica_3-4/
├── index.html                          # Interfaz principal de la app
├── login.html                          # Pantalla de login
├── css/
│   └── styles.css                      # Estilos de la aplicación
├── data/
│   └── users.json                      # Usuarios predeterminados
├── js/
│   ├── main.js                         # Punto de entrada
│   ├── config/
│   │   └── supabase.config.js         # Configuración de Supabase
│   ├── interfaces/                     # Abstracciones (SOLID)
│   │   ├── ITodoRepository.js
│   │   ├── ITodoService.js
│   │   ├── IAuthService.js            # ⭐ Nueva interfaz
│   │   └── IRealtimeService.js
│   ├── repositories/                   # Capa de datos
│   │   └── SupabaseTodoRepository.js  # ⭐ Con filtro por usuario
│   ├── services/                       # Lógica de negocio y P2P
│   │   ├── TodoService.js
│   │   ├── LocalAuthService.js        # ⭐ Nuevo servicio
│   │   └── SupabaseRealtimeService.js
│   └── controllers/                    # Coordinación UI
│       └── TodoController.js
├── README.md                           # Este archivo
├── ARQUITECTURA.md                     # Documentación técnica
└── .gitignore                          # Archivos ignorados por Git
```

## 🔧 Configuración de Supabase

La aplicación ya está configurada con las credenciales proporcionadas:

- **Project URL**: `https://afiiwdcqmbwjkkfpbodj.supabase.co`
- **Anon Key**: Configurada en `supabase.config.js`

**⚠️ Nota importante:** La BD no se modifica. Todos los usuarios comparten la misma tabla `todos` - esto permite demostrar la sincronización P2P en tiempo real cuando múltiples usuarios están conectados simultáneamente.

### Estructura de la Base de Datos

```sql
CREATE TABLE todos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  completed BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);
```

## 🎨 Funcionalidades

- 🔐 Login con usuarios predeterminados
- 👤 Espacio personal de tareas por usuario
- ✅ Crear nuevas tareas
- ☑️ Marcar tareas como completadas
- 🗑️ Eliminar tareas individuales
- 🧹 Limpiar todas las tareas completadas
- 🔍 Filtrar por: todas, activas, completadas
- 🔄 Sincronización automática P2P en tiempo real
- 📊 Indicador de estado de conexión
- 📈 Contador de tareas por categoría
- 🚪 Cerrar sesión

## 🔀 Flujo de Datos (P2P Multi-Usuario)

```
María (Laptop)                                   María (Phone)
    │                                                 │
    ├─→ Login como "maria" ──────┐                   │
    │                             │                   │
    ├─→ Crea "Comprar leche" ─────┼─────────────────┐│
    │                             │                  ││
    │                             ▼                  ││
    │                        Supabase                ││
    │                    [maria]Comprar leche        ││
    │                             │                  ││
    │                             │ Realtime Sync    ││
    │   ┌─────────────────────────┴──────────────┐  ││
    │   │                                        │  ││
    │   ▼                                        ▼  ││
    │  UI actualiza                           UI actualiza
    │  ✅ Tarea visible                       ✅ Tarea visible
    │                                                 │
    
Juan (Desktop) - NO VE la tarea de María ❌
    │
    ├─→ Login como  "juan"
    ├─→ Ve solo SUS tareas: [juan]Estudiar SOLID
    └─→ Aislamiento total entre usuarios ✅
```

## 📚 Patrones de Diseño Utilizados

1. **Repository Pattern**: Abstracción del acceso a datos
2. **Service Layer**: Lógica de negocio separada
3. **Dependency Injection**: Inyección de dependencias
4. **Observer Pattern**: Suscripción a eventos en tiempo real (P2P)
5. **Singleton**: Configuración única de Supabase y autenticación
6. **MVC**: Separación de responsabilidades (Model-View-Controller)

## 🛠️ Tecnologías Utilizadas

- **Frontend**: HTML5, CSS3, JavaScript ES6+
- **Backend**: Supabase (PostgreSQL + Realtime)
- **Autenticación**: Local (JSON) - sin modificar BD
- **Arquitectura**: P2P con sincronización en tiempo real
- **Principios**: SOLID, Clean Code

## 📝 Notas Técnicas

### Ventajas de la Arquitectura P2P Multi-Usuario

- ✅ No requiere servidor central para lógica de negocio
- ✅ Escalabilidad horizontal automática
- ✅ Sincronización en tiempo real sin costos adicionales
- ✅ Cada peer es independiente
- ✅ Tolerancia a fallos de peers individuales
- ✅ Aislamiento de datos por usuario
- ✅ No modifica estructura de BD existente

### Limitaciones

- ⚠️ Requiere conexión a internet (Supabase)
- ⚠️ Latencia dependiente de la conexión
- ⚠️ Conflictos de concurrencia manejados por la BD

## 🤝 Contribuciones

Este es un proyecto educativo para demostrar:
- Arquitectura P2P
- Principios SOLID
- Código limpio
- Patrones de diseño

## 📄 Licencia

Proyecto educativo - Sistemas II - 2026

## 👨‍💻 Autor

Desarrollado como práctica de arquitecturas de software.

---

**¡Disfruta de tu To-Do List P2P!** 🚀
