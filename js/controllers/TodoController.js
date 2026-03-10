/**
 * TodoController
 * 
 * Controlador que coordina entre la UI y los servicios.
 * Maneja eventos del DOM y actualiza la vista.
 * 
 * Principios aplicados:
 * - Single Responsibility Principle (SRP): Solo coordina UI y servicios
 * - Dependency Inversion Principle (DIP): Depende de abstracciones
 * - MVC Pattern: Actúa como controlador
 */

export class TodoController {
    #todoService;
    #realtimeService;
    #currentFilter = 'all';
    #elements = {};

    /**
     * Constructor con inyección de dependencias
     * @param {ITodoService} todoService - Servicio de todos
     * @param {IRealtimeService} realtimeService - Servicio de tiempo real
     */
    constructor(todoService, realtimeService) {
        if (!todoService || !realtimeService) {
            throw new Error('Los servicios son requeridos');
        }

        this.#todoService = todoService;
        this.#realtimeService = realtimeService;
        this.#cacheElements();
        this.#setupEventListeners();
    }

    /**
     * Inicializa el controlador
     */
    async initialize() {
        try {
            // Cargar todos iniciales
            await this.#loadTodos();

            // Suscribirse a cambios en tiempo real (P2P)
            this.#subscribeToRealtimeUpdates();

            // Actualizar estadísticas
            await this.#updateStatistics();

            console.log('[Controller] Inicializado correctamente');
        } catch (error) {
            console.error('[Controller] Error al inicializar:', error);
            this.#showError('Error al cargar la aplicación');
        }
    }

    /**
     * Cachea referencias a elementos del DOM
     * @private
     */
    #cacheElements() {
        this.#elements = {
            form: document.getElementById('todoForm'),
            input: document.getElementById('taskInput'),
            todosList: document.getElementById('todosList'),
            filterButtons: document.querySelectorAll('.filter-btn'),
            clearButton: document.getElementById('clearCompleted'),
            peerStatus: document.getElementById('peerStatus'),
            peerCount: document.getElementById('peerCount'),
            syncStatus: document.getElementById('syncStatus'),
            lastUpdate: document.getElementById('lastUpdate'),
            countAll: document.getElementById('countAll'),
            countActive: document.getElementById('countActive'),
            countCompleted: document.getElementById('countCompleted')
        };
    }

    /**
     * Configura los event listeners
     * @private
     */
    #setupEventListeners() {
        // Formulario de creación
        this.#elements.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.#handleCreateTodo();
        });

        // Filtros
        this.#elements.filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                this.#handleFilterChange(btn.dataset.filter);
            });
        });

        // Limpiar completados
        this.#elements.clearButton.addEventListener('click', () => {
            this.#handleClearCompleted();
        });
    }

    /**
     * Suscribe a actualizaciones en tiempo real (P2P)
     * @private
     */
    #subscribeToRealtimeUpdates() {
        this.#realtimeService.subscribe((event) => {
            console.log('[P2P] Evento recibido:', event);

            if (event.eventType === 'CONNECTION_STATUS') {
                this.#updateConnectionStatus(event);
            } else {
                // Recargar todos cuando hay cambios de otros peers
                this.#loadTodos();
                this.#updateStatistics();
                this.#updateSyncStatus();
            }
        });

        // Actualizar estado inicial
        this.#updateConnectionStatus({
            connected: this.#realtimeService.isConnected(),
            peersConnected: this.#realtimeService.getPeersCount?.() || 0
        });
    }

    /**
     * Actualiza el estado de conexión P2P en la UI
     * @private
     */
    #updateConnectionStatus(status) {
        if (status.connected) {
            this.#elements.peerStatus.classList.remove('disconnected');
            this.#elements.peerCount.textContent = `Conectado como Peer`;
        } else {
            this.#elements.peerStatus.classList.add('disconnected');
            this.#elements.peerCount.textContent = 'Desconectado';
        }
    }

    /**
     * Actualiza el indicador de sincronización
     * @private
     */
    #updateSyncStatus() {
        this.#elements.syncStatus.textContent = '🔄 Sincronizado';
        this.#elements.lastUpdate.textContent = new Date().toLocaleTimeString();
    }

    /**
     * Carga los todos desde el servicio
     * @private
     */
    async #loadTodos() {
        try {
            const todos = await this.#todoService.getTodos(this.#currentFilter);
            this.#renderTodos(todos);
        } catch (error) {
            console.error('Error al cargar todos:', error);
            this.#showError('Error al cargar las tareas');
        }
    }

    /**
     * Renderiza la lista de todos
     * @private
     */
    #renderTodos(todos) {
        if (todos.length === 0) {
            this.#elements.todosList.innerHTML = this.#getEmptyStateHTML();
            return;
        }

        const todosHTML = todos.map(todo => this.#getTodoItemHTML(todo)).join('');
        this.#elements.todosList.innerHTML = todosHTML;

        // Agregar event listeners a los elementos renderizados
        this.#attachTodoEventListeners();
    }

    /**
     * Genera HTML para un item de todo
     * @private
     */
    #getTodoItemHTML(todo) {
        const date = new Date(todo.created_at);
        const formattedDate = date.toLocaleDateString('es-ES', { 
            day: '2-digit', 
            month: 'short',
            hour: '2-digit',
            minute: '2-digit'
        });

        return `
            <div class="todo-item ${todo.completed ? 'completed' : ''}" data-id="${todo.id}">
                <input 
                    type="checkbox" 
                    class="todo-checkbox" 
                    ${todo.completed ? 'checked' : ''}
                    data-id="${todo.id}"
                >
                <div class="todo-content">
                    <div>${todo.title}</div>
                    <div class="todo-meta">${formattedDate}</div>
                </div>
                <button class="btn-delete" data-id="${todo.id}">
                    🗑️
                </button>
            </div>
        `;
    }

    /**
     * Genera HTML para estado vacío
     * @private
     */
    #getEmptyStateHTML() {
        const messages = {
            all: { icon: '📝', text: 'No hay tareas. ¡Crea tu primera tarea!' },
            active: { icon: '✅', text: 'No hay tareas activas' },
            completed: { icon: '🎉', text: 'No hay tareas completadas' }
        };

        const { icon, text } = messages[this.#currentFilter];

        return `
            <div class="empty-state">
                <div class="empty-state-icon">${icon}</div>
                <p>${text}</p>
            </div>
        `;
    }

    /**
     * Adjunta event listeners a los items de todo renderizados
     * @private
     */
    #attachTodoEventListeners() {
        // Checkboxes
        document.querySelectorAll('.todo-checkbox').forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                this.#handleToggleTodo(e.target.dataset.id);
            });
        });

        // Botones de eliminar
        document.querySelectorAll('.btn-delete').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.#handleDeleteTodo(e.target.dataset.id);
            });
        });
    }

    /**
     * Maneja la creación de un nuevo todo
     * @private
     */
    async #handleCreateTodo() {
        const title = this.#elements.input.value.trim();

        if (!title) {
            return;
        }

        try {
            await this.#todoService.createTodo(title);
            this.#elements.input.value = '';
            // No necesitamos recargar, el evento P2P lo hará
        } catch (error) {
            console.error('Error al crear todo:', error);
            this.#showError(error.message);
        }
    }

    /**
     * Maneja el cambio de estado de un todo
     * @private
     */
    async #handleToggleTodo(id) {
        try {
            await this.#todoService.toggleTodo(id);
            // El evento P2P actualizará la UI
        } catch (error) {
            console.error('Error al actualizar todo:', error);
            this.#showError(error.message);
        }
    }

    /**
     * Maneja la eliminación de un todo
     * @private
     */
    async #handleDeleteTodo(id) {
        try {
            await this.#todoService.deleteTodo(id);
            // El evento P2P actualizará la UI
        } catch (error) {
            console.error('Error al eliminar todo:', error);
            this.#showError(error.message);
        }
    }

    /**
     * Maneja el cambio de filtro
     * @private
     */
    async #handleFilterChange(filter) {
        this.#currentFilter = filter;

        // Actualizar botones activos
        this.#elements.filterButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === filter);
        });

        await this.#loadTodos();
    }

    /**
     * Maneja la limpieza de todos completados
     * @private
     */
    async #handleClearCompleted() {
        try {
            const count = await this.#todoService.clearCompleted();
            console.log(`${count} tareas eliminadas`);
            // El evento P2P actualizará la UI
        } catch (error) {
            console.error('Error al limpiar completados:', error);
            this.#showError(error.message);
        }
    }

    /**
     * Actualiza las estadísticas en los contadores
     * @private
     */
    async #updateStatistics() {
        try {
            const stats = await this.#todoService.getStatistics();
            
            this.#elements.countAll.textContent = stats.total;
            this.#elements.countActive.textContent = stats.active;
            this.#elements.countCompleted.textContent = stats.completed;

            // Deshabilitar botón de limpiar si no hay completados
            this.#elements.clearButton.disabled = stats.completed === 0;
        } catch (error) {
            console.error('Error al actualizar estadísticas:', error);
        }
    }

    /**
     * Muestra un mensaje de error al usuario
     * @private
     */
    #showError(message) {
        // Simple alert por ahora, se puede mejorar con un toast notification
        alert(message);
    }

    /**
     * Limpia recursos al destruir el controlador
     */
    destroy() {
        this.#realtimeService.unsubscribe();
        console.log('[Controller] Recursos liberados');
    }
}
