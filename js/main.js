/**
 * main.js - Punto de entrada de la aplicación
 * 
 * Este archivo coordina la inicialización de todos los componentes
 * siguiendo el principio de Dependency Injection y composición.
 * 
 * Arquitectura P2P:
 * - Cada cliente se conecta directamente a Supabase
 * - Los cambios se sincronizan en tiempo real entre todos los peers
 * - No existe un servidor central para la lógica de negocio
 * - Supabase actúa como el medio de sincronización distribuida
 * - TODOS los usuarios ven TODAS las tareas (lista compartida)
 * - Cuando varios usuarios están conectados, ven los cambios en tiempo real
 */

import { LocalAuthService } from './services/LocalAuthService.js';
import { SupabaseTodoRepository } from './repositories/SupabaseTodoRepository.js';
import { TodoService } from './services/TodoService.js';
import { SupabaseRealtimeService } from './services/SupabaseRealtimeService.js';
import { TodoController } from './controllers/TodoController.js';

/**
 * Clase principal de la aplicación
 */
class App {
    #controller = null;
    #authService = null;

    /**
     * Inicializa la aplicación con Dependency Injection
     */
    async initialize() {
        try {
            console.log('🚀 Iniciando aplicación P2P To-Do List...');

            // 1. Crear servicio de autenticación
            this.#authService = new LocalAuthService();
            await this.#authService.loadUsers();

            // 2. Verificar autenticación
            if (!this.#authService.isAuthenticated()) {
                console.log('⚠️ Usuario no autenticado, redirigiendo al login...');
                window.location.href = 'login.html';
                return;
            }

            const currentUser = this.#authService.getCurrentUser();
            console.log('✅ Usuario autenticado:', currentUser.displayName);

            // 3. Actualizar UI con información del usuario
            this.#updateUserUI(currentUser);

            // 4. Crear el repositorio (lista compartida - todos ven todas las tareas)
            const todoRepository = new SupabaseTodoRepository();

            // 5. Crear el servicio de lógica de negocio (inyectando el repositorio)
            const todoService = new TodoService(todoRepository);

            // 6. Crear el servicio de tiempo real para P2P
            const realtimeService = new SupabaseRealtimeService();

            // 7. Crear el controlador (inyectando los servicios)
            this.#controller = new TodoController(todoService, realtimeService);

            // 8. Inicializar el controlador
            await this.#controller.initialize();

            // 9. Configurar evento de logout
            this.#setupLogout();

            console.log('✅ Aplicación inicializada correctamente');
            console.log(`🌐 Arquitectura P2P activa - Usuario: ${currentUser.displayName}`);
            console.log('📡 Sincronización en tiempo real habilitada');

            // Manejar cierre de la aplicación
            this.#setupCleanup();

        } catch (error) {
            console.error('❌ Error al inicializar la aplicación:', error);
            this.#showFatalError(error);
        }
    }

    /**
     * Actualiza la UI con información del usuario
     * @private
     */
    #updateUserUI(user) {
        const userAvatarEl = document.getElementById('userAvatar');
        const userNameEl = document.getElementById('userName');

        if (userAvatarEl) {
            userAvatarEl.textContent = user.avatar;
        }
        if (userNameEl) {
            userNameEl.textContent = user.displayName;
        }
    }

    /**
     * Configura el botón de logout
     * @private
     */
    #setupLogout() {
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                if (confirm('¿Estás seguro de cerrar sesión?')) {
                    this.#authService.logout();
                    window.location.href = 'login.html';
                }
            });
        }
    }

    /**
     * Configura la limpieza de recursos al cerrar
     * @private
     */
    #setupCleanup() {
        window.addEventListener('beforeunload', () => {
            if (this.#controller) {
                this.#controller.destroy();
            }
        });
    }

    /**
     * Muestra un error fatal al usuario
     * @private
     */
    #showFatalError(error) {
        const container = document.querySelector('.container');
        if (container) {
            container.innerHTML = `
                <div style="padding: 2rem; text-align: center;">
                    <h2 style="color: #ef4444;">❌ Error al inicializar la aplicación</h2>
                    <p style="color: #6b7280; margin-top: 1rem;">
                        ${error.message || 'Error desconocido'}
                    </p>
                    <button 
                        onclick="location.reload()" 
                        style="margin-top: 1rem; padding: 0.75rem 1.5rem; background: #4f46e5; color: white; border: none; border-radius: 0.5rem; cursor: pointer;"
                    >
                        Reintentar
                    </button>
                    <button 
                        onclick="location.href='login.html'" 
                        style="margin-top: 0.5rem; margin-left: 0.5rem; padding: 0.75rem 1.5rem; background: #6b7280; color: white; border: none; border-radius: 0.5rem; cursor: pointer;"
                    >
                        Volver al login
                    </button>
                </div>
            `;
        }
    }
}

// Inicializar la aplicación cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        const app = new App();
        app.initialize();
    });
} else {
    const app = new App();
    app.initialize();
}
