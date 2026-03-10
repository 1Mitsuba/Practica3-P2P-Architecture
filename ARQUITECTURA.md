# 🏗️ Arquitectura SOLID - Documentación Técnica

## Diagrama de Arquitectura P2P

```
┌────────────────────────────────────────────────────────────────┐
│                         PEER (Cliente)                         │
├────────────────────────────────────────────────────────────────┤
│                                                                │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    UI Layer (HTML/CSS)                   │  │
│  └────────────────────────┬─────────────────────────────────┘  │
│                           │                                    │
│  ┌────────────────────────▼─────────────────────────────────┐  │
│  │              TodoController (Coordinator)                │  │
│  │         - Maneja eventos UI                              │  │
│  │         - Coordina servicios                             │  │
│  │         - Actualiza vista                                │  │
│  └────────────┬─────────────────────────┬───────────────────┘  │
│               │                         │                      │
│  ┌────────────▼────────────┐  ┌─────────▼──────────────────┐   │
│  │    TodoService          │  │ SupabaseRealtimeService    │   │
│  │  (Business Logic)       │  │    (P2P Sync)              │   │
│  │  - Validaciones         │  │ - Suscripción a cambios    │   │
│  │  - Filtros              │  │ - Notificación de eventos  │   │
│  │  - Estadísticas         │  │ - Estado de conexión       │   │
│  └────────────┬────────────┘  └────────────────────────────┘   │
│               │                                                │
│  ┌────────────▼─────────────┐                                  │
│  │ SupabaseTodoRepository   │                                  │
│  │    (Data Access)         │                                  │
│  │  - CRUD operations       │                                  │
│  │  - Queries               │                                  │
│  └────────────┬─────────────┘                                  │
│               │                                                │
│  ┌────────────▼─────────────┐                                  │
│  │   SupabaseConfig         │                                  │
│  │   (Configuration)        │                                  │
│  └────────────┬─────────────┘                                  │
└───────────────┼────────────────────────────────────────────────┘
                │
                │ HTTP/WebSocket
                │
┌───────────────▼─────────────────────────────────────────────────┐
│                      SUPABASE (Backend)                         │
├─────────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐   │
│  │  PostgreSQL  │  │   Realtime   │  │  Row Level Security  │   │
│  │   Database   │  │  Broadcasting│  │        (RLS)         │   │
│  └──────────────┘  └──────────────┘  └──────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                │
                │ Broadcast to all peers
                │
      ┌─────────┼─────────┐
      │         │         │
   [Peer 2]  [Peer 3]  [Peer N]
```

## Principios SOLID en Detalle

### 1️⃣ Single Responsibility Principle (SRP)

**Cada clase tiene una única razón para cambiar.**

#### SupabaseConfig
```javascript
Responsabilidad: Gestionar la configuración de Supabase
- ✅ Inicializar cliente
- ✅ Proporcionar instancia singleton
- ❌ NO maneja lógica de negocio
- ❌ NO realiza queries
```

#### SupabaseTodoRepository
```javascript
Responsabilidad: Acceso a datos de todos
- ✅ CRUD operations
- ✅ Queries a la base de datos
- ❌ NO valida datos de negocio
- ❌ NO maneja UI
```

#### TodoService
```javascript
Responsabilidad: Lógica de negocio de todos
- ✅ Validaciones
- ✅ Filtros y transformaciones
- ✅ Estadísticas
- ❌ NO accede directamente a la BD
- ❌ NO maneja UI
```

#### SupabaseRealtimeService
```javascript
Responsabilidad: Sincronización P2P en tiempo real
- ✅ Suscripción a cambios
- ✅ Notificación de eventos
- ✅ Estado de conexión
- ❌ NO maneja datos de todos
- ❌ NO modifica la BD
```

#### TodoController
```javascript
Responsabilidad: Coordinación entre UI y servicios
- ✅ Manejo de eventos DOM
- ✅ Actualización de vista
- ✅ Coordinación de servicios
- ❌ NO implementa lógica de negocio
- ❌ NO accede directamente a datos
```

---

### 2️⃣ Open/Closed Principle (OCP)

**Abierto para extensión, cerrado para modificación.**

#### Ejemplo: ITodoRepository

```javascript
// ✅ Puedes crear nuevas implementaciones sin modificar el código existente

// Implementación actual
class SupabaseTodoRepository extends ITodoRepository { }

// Nuevas implementaciones posibles (extensión):
class LocalStorageTodoRepository extends ITodoRepository { }
class FirebaseTodoRepository extends ITodoRepository { }
class MongoDBTodoRepository extends ITodoRepository { }

// El TodoService seguirá funcionando sin cambios
class TodoService {
    constructor(repository) { // Cualquier ITodoRepository
        this.repository = repository;
    }
}
```

---

### 3️⃣ Liskov Substitution Principle (LSP)

**Las implementaciones pueden sustituirse por sus abstracciones.**

```javascript
// ✅ Cualquier implementación de ITodoRepository puede usarse
const supabaseRepo = new SupabaseTodoRepository();
const localRepo = new LocalStorageTodoRepository();

// Ambas funcionan de la misma manera
const service1 = new TodoService(supabaseRepo);
const service2 = new TodoService(localRepo);

// El comportamiento es consistente
await service1.getTodos(); // ✅ Funciona
await service2.getTodos(); // ✅ Funciona
```

---

### 4️⃣ Interface Segregation Principle (ISP)

**Interfaces específicas mejor que una genérica.**

#### ❌ Violación del ISP
```javascript
// Interfaz demasiado grande
class IDataService {
    getTodos() {}
    createTodo() {}
    subscribeTodos() {}
    unsubscribeTodos() {}
    validateTodo() {}
    filterTodos() {}
}
```

#### ✅ Cumplimiento del ISP
```javascript
// Interfaces segregadas por responsabilidad
class ITodoRepository {      // Solo datos
    getTodos() {}
    createTodo() {}
}

class IRealtimeService {     // Solo realtime
    subscribe() {}
    unsubscribe() {}
}

class ITodoService {         // Solo lógica de negocio
    validateTodo() {}
    filterTodos() {}
}
```

---

### 5️⃣ Dependency Inversion Principle (DIP)

**Depender de abstracciones, no de implementaciones.**

#### ❌ Violación del DIP
```javascript
class TodoService {
    constructor() {
        // ❌ Depende de implementación concreta
        this.repository = new SupabaseTodoRepository();
    }
}
```

#### ✅ Cumplimiento del DIP
```javascript
class TodoService {
    constructor(repository) {
        // ✅ Depende de abstracción (ITodoRepository)
        // Puede recibir cualquier implementación
        this.repository = repository;
    }
}

// Inyección de dependencias
const repo = new SupabaseTodoRepository();
const service = new TodoService(repo); // DI manual
```

---

## Flujo de Datos Completo

### Crear un Todo

```
Usuario hace clic en "Agregar"
         │
         ▼
TodoController.handleCreateTodo()
         │
         ├─→ Validación básica de UI
         │
         ▼
TodoService.createTodo(title)
         │
         ├─→ Validación de negocio (longitud, formato)
         │
         ▼
SupabaseTodoRepository.create(todo)
         │
         ├─→ INSERT en Supabase
         │
         ▼
Supabase Realtime Trigger
         │
         ├─────────────────────────────┐
         │                             │
         ▼                             ▼
SupabaseRealtimeService.onInsert    [Otros Peers]
         │                             │
         ├─→ Notifica callbacks        ├─→ Notifica callbacks
         │                             │
         ▼                             ▼
TodoController callback           TodoController callback
         │                             │
         ├─→ Actualiza UI              ├─→ Actualiza UI
         │                             │
         ▼                             ▼
   [Usuario 1 ve el cambio]      [Usuario 2 ve el cambio]
```

---

## Patrones Adicionales

### 1. Repository Pattern
```
Abstrae el acceso a datos
Permite cambiar la fuente de datos sin afectar la lógica de negocio
```

### 2. Service Layer Pattern
```
Encapsula la lógica de negocio
Proporciona una API limpia para el controlador
```

### 3. Observer Pattern (P2P)
```
Los peers observan cambios en Supabase
Se notifican automáticamente cuando hay actualizaciones
```

### 4. Dependency Injection
```
Las dependencias se inyectan en constructores
Facilita testing y flexibilidad
```

### 5. Singleton Pattern
```
SupabaseConfig mantiene una única instancia
Evita múltiples conexiones innecesarias
```

---

## Testing (Posibilidades)

### Unit Testing
```javascript
// TodoService es fácil de testear porque depende de abstracciones
const mockRepo = {
    getAll: jest.fn().mockResolvedValue([]),
    create: jest.fn()
};

const service = new TodoService(mockRepo);
await service.createTodo('Test');

expect(mockRepo.create).toHaveBeenCalled();
```

### Integration Testing
```javascript
// Usar un repositorio de test
const testRepo = new InMemoryTodoRepository();
const service = new TodoService(testRepo);
const controller = new TodoController(service, mockRealtimeService);
```

---

## Ventajas de esta Arquitectura

1. **Mantenibilidad**: Código organizado y fácil de mantener
2. **Testabilidad**: Cada componente se puede testear aisladamente
3. **Escalabilidad**: Fácil agregar nuevas funcionalidades
4. **Flexibilidad**: Cambiar implementaciones sin afectar el sistema
5. **Reusabilidad**: Componentes reutilizables en otros proyectos
6. **Claridad**: Responsabilidades bien definidas

---

## Extensiones Futuras

### Agregar autenticación
```javascript
class AuthService extends IAuthService {
    async login(credentials) { }
    async logout() { }
    getCurrentUser() { }
}

// Inyectar en los servicios existentes
const todoService = new TodoService(repository, authService);
```

### Agregar caché local
```javascript
class CachedTodoRepository extends ITodoRepository {
    constructor(repository, cache) {
        this.repository = repository;
        this.cache = cache;
    }
    
    async getAll() {
        const cached = this.cache.get('todos');
        if (cached) return cached;
        
        const todos = await this.repository.getAll();
        this.cache.set('todos', todos);
        return todos;
    }
}
```

### Agregar logging
```javascript
class LoggedTodoService extends ITodoService {
    constructor(service, logger) {
        this.service = service;
        this.logger = logger;
    }
    
    async createTodo(title) {
        this.logger.log('Creating todo', title);
        const result = await this.service.createTodo(title);
        this.logger.log('Todo created', result);
        return result;
    }
}
```

---

**Esta arquitectura demuestra cómo aplicar principios SOLID en una aplicación real con arquitectura P2P.** 🚀
