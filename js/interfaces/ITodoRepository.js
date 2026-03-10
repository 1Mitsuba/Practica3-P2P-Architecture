/**
 * Interfaz ITodoRepository
 * 
 * Define el contrato para los repositorios de Todos.
 * Principios aplicados:
 * - Interface Segregation Principle (ISP): Interfaz específica para operaciones de todos
 * - Dependency Inversion Principle (DIP): Las clases de alto nivel dependen de abstracciones
 */

export class ITodoRepository {
    /**
     * Obtiene todos los todos de la base de datos
     * @returns {Promise<Array>} Lista de todos
     */
    async getAll() {
        throw new Error('Método getAll() debe ser implementado');
    }

    /**
     * Crea un nuevo todo
     * @param {Object} todo - Datos del todo a crear
     * @returns {Promise<Object>} Todo creado
     */
    async create(todo) {
        throw new Error('Método create() debe ser implementado');
    }

    /**
     * Actualiza un todo existente
     * @param {string} id - ID del todo
     * @param {Object} updates - Datos a actualizar
     * @returns {Promise<Object>} Todo actualizado
     */
    async update(id, updates) {
        throw new Error('Método update() debe ser implementado');
    }

    /**
     * Elimina un todo
     * @param {string} id - ID del todo a eliminar
     * @returns {Promise<boolean>} True si se eliminó correctamente
     */
    async delete(id) {
        throw new Error('Método delete() debe ser implementado');
    }

    /**
     * Elimina todos los todos completados
     * @returns {Promise<number>} Cantidad de todos eliminados
     */
    async deleteCompleted() {
        throw new Error('Método deleteCompleted() debe ser implementado');
    }
}
