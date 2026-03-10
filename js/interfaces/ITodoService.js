/**
 * Interfaz ITodoService
 * 
 * Define el contrato para servicios de lógica de negocio de todos.
 * Principios aplicados:
 * - Interface Segregation Principle (ISP): Interfaz específica para lógica de negocio
 * - Single Responsibility Principle (SRP): Separación entre lógica de negocio y acceso a datos
 */

export class ITodoService {
    /**
     * Obtiene todos los todos filtrados
     * @param {string} filter - Filtro a aplicar ('all', 'active', 'completed')
     * @returns {Promise<Array>} Lista de todos filtrados
     */
    async getTodos(filter = 'all') {
        throw new Error('Método getTodos() debe ser implementado');
    }

    /**
     * Crea un nuevo todo con validaciones
     * @param {string} title - Título del todo
     * @returns {Promise<Object>} Todo creado
     */
    async createTodo(title) {
        throw new Error('Método createTodo() debe ser implementado');
    }

    /**
     * Alterna el estado completado de un todo
     * @param {string} id - ID del todo
     * @returns {Promise<Object>} Todo actualizado
     */
    async toggleTodo(id) {
        throw new Error('Método toggleTodo() debe ser implementado');
    }

    /**
     * Elimina un todo
     * @param {string} id - ID del todo
     * @returns {Promise<boolean>} True si se eliminó
     */
    async deleteTodo(id) {
        throw new Error('Método deleteTodo() debe ser implementado');
    }

    /**
     * Limpia todos los todos completados
     * @returns {Promise<number>} Cantidad eliminada
     */
    async clearCompleted() {
        throw new Error('Método clearCompleted() debe ser implementado');
    }

    /**
     * Obtiene estadísticas de los todos
     * @returns {Promise<Object>} Estadísticas
     */
    async getStatistics() {
        throw new Error('Método getStatistics() debe ser implementado');
    }
}
