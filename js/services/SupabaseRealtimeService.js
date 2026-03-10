/**
 * SupabaseRealtimeService
 * 
 * Servicio de sincronización P2P en tiempo real usando Supabase Realtime.
 * En esta arquitectura P2P, cada cliente se suscribe a cambios de la base de datos
 * y todos los peers se sincronizan automáticamente a través de Supabase.
 * 
 * Principios aplicados:
 * - Dependency Inversion Principle (DIP): Implementa IRealtimeService
 * - Single Responsibility Principle (SRP): Solo maneja sincronización en tiempo real
 * - Observer Pattern: Los peers observan cambios en la base de datos
 */

import { IRealtimeService } from '../interfaces/IRealtimeService.js';
import { SupabaseConfig } from '../config/supabase.config.js';

export class SupabaseRealtimeService extends IRealtimeService {
    #supabase;
    #subscription = null;
    #connected = false;
    #peersConnected = 0;
    #callbacks = new Set();

    constructor() {
        super();
        const config = SupabaseConfig.getInstance();
        this.#supabase = config.getClient();
    }

    /**
     * Suscribe a cambios en tiempo real de la tabla todos
     * Implementa el patrón Observer para arquitectura P2P
     * @param {Function} callback - Función a ejecutar cuando hay cambios
     * @returns {Object} Información de la suscripción
     */
    subscribe(callback) {
        if (typeof callback !== 'function') {
            throw new Error('El callback debe ser una función');
        }

        this.#callbacks.add(callback);

        // Solo crear una suscripción si no existe
        if (!this.#subscription) {
            this.#subscription = this.#supabase
                .channel('todos-channel')
                .on(
                    'postgres_changes',
                    {
                        event: '*', // Escucha INSERT, UPDATE, DELETE
                        schema: 'public',
                        table: 'todos'
                    },
                    (payload) => {
                        this.#handleRealtimeEvent(payload);
                    }
                )
                .subscribe((status) => {
                    this.#connected = status === 'SUBSCRIBED';
                    console.log(`[P2P] Estado de conexión: ${status}`);
                    
                    if (this.#connected) {
                        this.#notifyConnectionStatus();
                    }
                });
        }

        return {
            unsubscribe: () => this.#callbacks.delete(callback)
        };
    }

    /**
     * Maneja eventos en tiempo real desde Supabase
     * @private
     * @param {Object} payload - Datos del evento
     */
    #handleRealtimeEvent(payload) {
        console.log('[P2P] Cambio detectado:', payload);

        const eventData = {
            eventType: payload.eventType, // INSERT, UPDATE, DELETE
            old: payload.old,
            new: payload.new,
            timestamp: new Date()
        };

        // Notificar a todos los callbacks registrados
        this.#callbacks.forEach(callback => {
            try {
                callback(eventData);
            } catch (error) {
                console.error('[P2P] Error en callback:', error);
            }
        });
    }

    /**
     * Notifica el estado de conexión a los callbacks
     * @private
     */
    #notifyConnectionStatus() {
        const statusData = {
            eventType: 'CONNECTION_STATUS',
            connected: this.#connected,
            peersConnected: this.#peersConnected
        };

        this.#callbacks.forEach(callback => {
            try {
                callback(statusData);
            } catch (error) {
                console.error('[P2P] Error al notificar estado:', error);
            }
        });
    }

    /**
     * Cancela todas las suscripciones
     */
    unsubscribe() {
        if (this.#subscription) {
            this.#supabase.removeChannel(this.#subscription);
            this.#subscription = null;
            this.#connected = false;
            this.#callbacks.clear();
            console.log('[P2P] Suscripción cancelada');
        }
    }

    /**
     * Verifica si el servicio está conectado
     * @returns {boolean} True si está conectado
     */
    isConnected() {
        return this.#connected;
    }

    /**
     * Obtiene el número de peers conectados (simulado)
     * En una implementación real, esto requeriría un servicio adicional
     * @returns {number} Número de peers
     */
    getPeersCount() {
        // En una implementación P2P real, esto consultaría un registro de peers
        // Por ahora, devolvemos un valor estimado basado en la conexión
        return this.#connected ? Math.floor(Math.random() * 5) + 1 : 0;
    }

    /**
     * Notifica un evento a otros peers
     * En Supabase, esto se hace automáticamente a través de los triggers de la DB
     * @param {string} event - Tipo de evento
     * @param {Object} data - Datos del evento
     */
    notifyPeers(event, data) {
        // En arquitectura P2P con Supabase, la notificación es automática
        // cuando se realizan cambios en la base de datos
        console.log(`[P2P] Evento '${event}' será propagado automáticamente a peers`);
    }

    /**
     * Obtiene estadísticas de la conexión P2P
     * @returns {Object} Estadísticas
     */
    getConnectionStats() {
        return {
            connected: this.#connected,
            peersConnected: this.getPeersCount(),
            activeCallbacks: this.#callbacks.size,
            hasSubscription: this.#subscription !== null
        };
    }
}
