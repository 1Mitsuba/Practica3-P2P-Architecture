/**
 * SupabaseTodoRepository
 * 
 * Implementación concreta del repositorio de Todos usando Supabase.
 * Principios aplicados:
 * - Dependency Inversion Principle (DIP): Implementa la interfaz ITodoRepository
 * - Single Responsibility Principle (SRP): Solo maneja el acceso a datos
 * - Open/Closed Principle (OCP): Abierto para extensión, cerrado para modificación
 * 
 * Todos los usuarios ven todas las tareas (lista compartida para demostrar P2P)
 */

import { ITodoRepository } from '../interfaces/ITodoRepository.js';
import { SupabaseConfig } from '../config/supabase.config.js';

export class SupabaseTodoRepository extends ITodoRepository {
    #supabase;
    #tableName = 'todos';

    constructor() {
        super();
        const config = SupabaseConfig.getInstance();
        this.#supabase = config.getClient();
    }

    /**
     * Obtiene todos los todos ordenados por fecha de creación
     * @returns {Promise<Array>} Lista de todos (compartida entre todos los usuarios)
     */
    async getAll() {
        try {
            const { data, error } = await this.#supabase
                .from(this.#tableName)
                .select('*')
                .order('created_at', { ascending: false });

            if (error) {
                throw new Error(`Error al obtener todos: ${error.message}`);
            }

            return data || [];
        } catch (error) {
            console.error('Error en getAll:', error);
            throw error;
        }
    }

    /**
     * Crea un nuevo todo
     * @param {Object} todo - Datos del todo (title, completed)
     * @returns {Promise<Object>} Todo creado
     */
    async create(todo) {
        try {
            const { data, error } = await this.#supabase
                .from(this.#tableName)
                .insert([{
                    title: todo.title,
                    completed: todo.completed || false
                }])
                .select()
                .single();

            if (error) {
                throw new Error(`Error al crear todo: ${error.message}`);
            }

            return data;
        } catch (error) {
            console.error('Error en create:', error);
            throw error;
        }
    }

    /**
     * Actualiza un todo existente
     * @param {string} id - ID del todo
     * @param {Object} updates - Campos a actualizar
     * @returns {Promise<Object>} Todo actualizado
     */
    async update(id, updates) {
        try {
            const { data, error } = await this.#supabase
                .from(this.#tableName)
                .update(updates)
                .eq('id', id)
                .select()
                .single();

            if (error) {
                throw new Error(`Error al actualizar todo: ${error.message}`);
            }

            return data;
        } catch (error) {
            console.error('Error en update:', error);
            throw error;
        }
    }

    /**
     * Elimina un todo por su ID
     * @param {string} id - ID del todo
     * @returns {Promise<boolean>} True si se eliminó correctamente
     */
    async delete(id) {
        try {
            const { error } = await this.#supabase
                .from(this.#tableName)
                .delete()
                .eq('id', id);

            if (error) {
                throw new Error(`Error al eliminar todo: ${error.message}`);
            }

            return true;
        } catch (error) {
            console.error('Error en delete:', error);
            throw error;
        }
    }

    /**
     * Elimina todos los todos marcados como completados
     * @returns {Promise<number>} Cantidad de todos eliminados
     */
    async deleteCompleted() {
        try {
            const { data: completed } = await this.#supabase
                .from(this.#tableName)
                .select('id')
                .eq('completed', true);

            const count = completed?.length || 0;

            if (count > 0) {
                const { error } = await this.#supabase
                    .from(this.#tableName)
                    .delete()
                    .eq('completed', true);

                if (error) {
                    throw new Error(`Error al eliminar completados: ${error.message}`);
                }
            }

            return count;
        } catch (error) {
            console.error('Error en deleteCompleted:', error);
            throw error;
        }
    }
}
