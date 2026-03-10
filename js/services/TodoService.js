/**
 * TodoService
 * 
 * Servicio que implementa la lógica de negocio para los Todos.
 * Actúa como intermediario entre el controlador y el repositorio.
 * 
 * Principios aplicados:
 * - Dependency Inversion Principle (DIP): Depende de abstracciones (ITodoRepository)
 * - Single Responsibility Principle (SRP): Solo maneja lógica de negocio
 * - Open/Closed Principle (OCP): Extensible sin modificar código existente
 */

import { ITodoService } from '../interfaces/ITodoService.js';

export class TodoService extends ITodoService {
    #repository;

    /**
     * Constructor que recibe el repositorio mediante inyección de dependencias
     * @param {ITodoRepository} repository - Repositorio de todos
     */
    constructor(repository) {
        super();
        if (!repository) {
            throw new Error('El repositorio es requerido');
        }
        this.#repository = repository;
    }

    /**
     * Obtiene todos los todos con filtro opcional
     * @param {string} filter - 'all', 'active', 'completed'
     * @returns {Promise<Array>} Lista de todos filtrados
     */
    async getTodos(filter = 'all') {
        try {
            const todos = await this.#repository.getAll();
            return this.#applyFilter(todos, filter);
        } catch (error) {
            console.error('Error al obtener todos:', error);
            throw new Error('No se pudieron cargar las tareas');
        }
    }

    /**
     * Crea un nuevo todo validando los datos
     * @param {string} title - Título del todo
     * @returns {Promise<Object>} Todo creado
     */
    async createTodo(title) {
        // Validaciones de negocio
        const validatedTitle = this.#validateTitle(title);
        
        try {
            const newTodo = {
                title: validatedTitle,
                completed: false
            };

            return await this.#repository.create(newTodo);
        } catch (error) {
            console.error('Error al crear todo:', error);
            throw new Error('No se pudo crear la tarea');
        }
    }

    /**
     * Alterna el estado completado de un todo
     * @param {string} id - ID del todo
     * @returns {Promise<Object>} Todo actualizado
     */
    async toggleTodo(id) {
        try {
            // Primero obtenemos el todo actual para conocer su estado
            const todos = await this.#repository.getAll();
            const todo = todos.find(t => t.id === id);

            if (!todo) {
                throw new Error('Tarea no encontrada');
            }

            return await this.#repository.update(id, {
                completed: !todo.completed
            });
        } catch (error) {
            console.error('Error al actualizar todo:', error);
            throw new Error('No se pudo actualizar la tarea');
        }
    }

    /**
     * Elimina un todo
     * @param {string} id - ID del todo
     * @returns {Promise<boolean>} True si se eliminó
     */
    async deleteTodo(id) {
        try {
            if (!id) {
                throw new Error('ID es requerido');
            }

            return await this.#repository.delete(id);
        } catch (error) {
            console.error('Error al eliminar todo:', error);
            throw new Error('No se pudo eliminar la tarea');
        }
    }

    /**
     * Elimina todos los todos completados
     * @returns {Promise<number>} Cantidad de todos eliminados
     */
    async clearCompleted() {
        try {
            return await this.#repository.deleteCompleted();
        } catch (error) {
            console.error('Error al limpiar completados:', error);
            throw new Error('No se pudieron eliminar las tareas completadas');
        }
    }

    /**
     * Obtiene estadísticas de los todos
     * @returns {Promise<Object>} Estadísticas con contadores
     */
    async getStatistics() {
        try {
            const todos = await this.#repository.getAll();
            
            return {
                total: todos.length,
                active: todos.filter(t => !t.completed).length,
                completed: todos.filter(t => t.completed).length
            };
        } catch (error) {
            console.error('Error al obtener estadísticas:', error);
            return { total: 0, active: 0, completed: 0 };
        }
    }

    /**
     * Valida el título del todo
     * @private
     * @param {string} title - Título a validar
     * @returns {string} Título validado
     * @throws {Error} Si el título no es válido
     */
    #validateTitle(title) {
        if (!title || typeof title !== 'string') {
            throw new Error('El título es requerido');
        }

        const trimmedTitle = title.trim();

        if (trimmedTitle.length === 0) {
            throw new Error('El título no puede estar vacío');
        }

        if (trimmedTitle.length > 200) {
            throw new Error('El título no puede exceder 200 caracteres');
        }

        return trimmedTitle;
    }

    /**
     * Aplica filtro a la lista de todos
     * @private
     * @param {Array} todos - Lista de todos
     * @param {string} filter - Filtro a aplicar
     * @returns {Array} Lista filtrada
     */
    #applyFilter(todos, filter) {
        switch (filter) {
            case 'active':
                return todos.filter(todo => !todo.completed);
            case 'completed':
                return todos.filter(todo => todo.completed);
            case 'all':
            default:
                return todos;
        }
    }
}
