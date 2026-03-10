/**
 * LocalAuthService
 * 
 * Servicio de autenticación local usando usuarios predeterminados en JSON.
 * Permite demostrar la arquitectura P2P sin modificar la base de datos.
 * 
 * Principios aplicados:
 * - Single Responsibility Principle: Solo maneja autenticación
 * - Dependency Inversion Principle: Implementa IAuthService
 */

import { IAuthService } from '../interfaces/IAuthService.js';

export class LocalAuthService extends IAuthService {
    #users = [];
    #currentUser = null;
    #storageKey = 'p2p_todo_current_user';

    constructor() {
        super();
        this.#loadCurrentUserFromStorage();
    }

    /**
     * Carga los usuarios desde el archivo JSON
     * @returns {Promise<Array>} Lista de usuarios
     */
    async loadUsers() {
        try {
            const response = await fetch('./data/users.json');
            if (!response.ok) {
                throw new Error('Error al cargar usuarios');
            }
            const data = await response.json();
            this.#users = data.users || [];
            return this.#users;
        } catch (error) {
            console.error('Error al cargar usuarios:', error);
            // Usuarios de fallback si no se puede cargar el JSON
            this.#users = [
                {
                    id: 'user1',
                    username: 'maria',
                    password: 'maria123',
                    displayName: 'María García',
                    avatar: '👩‍💻'
                },
                {
                    id: 'user2',
                    username: 'juan',
                    password: 'juan123',
                    displayName: 'Juan Pérez',
                    avatar: '👨‍💼'
                }
            ];
            return this.#users;
        }
    }

    /**
     * Realiza el login validando credenciales
     * @param {string} username - Nombre de usuario
     * @param {string} password - Contraseña
     * @returns {Promise<Object>} Usuario autenticado
     */
    async login(username, password) {
        if (!username || !password) {
            throw new Error('Usuario y contraseña son requeridos');
        }

        // Asegurar que los usuarios estén cargados
        if (this.#users.length === 0) {
            await this.loadUsers();
        }

        const user = this.#users.find(
            u => u.username.toLowerCase() === username.toLowerCase() && 
                 u.password === password
        );

        if (!user) {
            throw new Error('Usuario o contraseña incorrectos');
        }

        // Guardar usuario (sin contraseña)
        this.#currentUser = {
            id: user.id,
            username: user.username,
            displayName: user.displayName,
            avatar: user.avatar
        };

        // Persistir en localStorage
        this.#saveCurrentUserToStorage();

        return this.#currentUser;
    }

    /**
     * Cierra la sesión del usuario
     */
    logout() {
        this.#currentUser = null;
        localStorage.removeItem(this.#storageKey);
    }

    /**
     * Obtiene el usuario actual
     * @returns {Object|null} Usuario actual
     */
    getCurrentUser() {
        return this.#currentUser;
    }

    /**
     * Verifica si hay un usuario autenticado
     * @returns {boolean} True si hay usuario
     */
    isAuthenticated() {
        return this.#currentUser !== null;
    }

    /**
     * Guarda el usuario actual en localStorage
     * @private
     */
    #saveCurrentUserToStorage() {
        if (this.#currentUser) {
            localStorage.setItem(
                this.#storageKey, 
                JSON.stringify(this.#currentUser)
            );
        }
    }

    /**
     * Carga el usuario desde localStorage si existe
     * @private
     */
    #loadCurrentUserFromStorage() {
        try {
            const stored = localStorage.getItem(this.#storageKey);
            if (stored) {
                this.#currentUser = JSON.parse(stored);
            }
        } catch (error) {
            console.error('Error al cargar usuario desde storage:', error);
            this.#currentUser = null;
        }
    }

    /**
     * Obtiene todos los usuarios disponibles (sin contraseñas)
     * @returns {Array} Lista de usuarios públicos
     */
    getAvailableUsers() {
        return this.#users.map(u => ({
            username: u.username,
            displayName: u.displayName,
            avatar: u.avatar
        }));
    }
}
