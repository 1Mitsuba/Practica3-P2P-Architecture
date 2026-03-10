/**
 * Interfaz IAuthService
 * 
 * Define el contrato para servicios de autenticación.
 * Principios SOLID: Interface Segregation Principle
 */

export class IAuthService {
    /**
     * Realiza el login de un usuario
     * @param {string} username - Nombre de usuario
     * @param {string} password - Contraseña
     * @returns {Promise<Object>} Usuario autenticado
     */
    async login(username, password) {
        throw new Error('Método login() debe ser implementado');
    }

    /**
     * Cierra la sesión del usuario actual
     */
    logout() {
        throw new Error('Método logout() debe ser implementado');
    }

    /**
     * Obtiene el usuario actual
     * @returns {Object|null} Usuario actual o null
     */
    getCurrentUser() {
        throw new Error('Método getCurrentUser() debe ser implementado');
    }

    /**
     * Verifica si hay un usuario autenticado
     * @returns {boolean} True si hay usuario autenticado
     */
    isAuthenticated() {
        throw new Error('Método isAuthenticated() debe ser implementado');
    }

    /**
     * Carga los usuarios disponibles
     * @returns {Promise<Array>} Lista de usuarios
     */
    async loadUsers() {
        throw new Error('Método loadUsers() debe ser implementado');
    }
}
