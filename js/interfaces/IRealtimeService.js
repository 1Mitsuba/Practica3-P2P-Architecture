/**
 * Interfaz IRealtimeService
 * 
 * Define el contrato para servicios de sincronización en tiempo real (P2P).
 * Principios aplicados:
 * - Interface Segregation Principle (ISP): Interfaz específica para operaciones en tiempo real
 * - Open/Closed Principle (OCP): Permite diferentes implementaciones de sincronización
 */

export class IRealtimeService {
    /**
     * Suscribe a cambios en tiempo real
     * @param {Function} callback - Función a ejecutar cuando hay cambios
     * @returns {Object} Suscripción
     */
    subscribe(callback) {
        throw new Error('Método subscribe() debe ser implementado');
    }

    /**
     * Cancela la suscripción a cambios en tiempo real
     */
    unsubscribe() {
        throw new Error('Método unsubscribe() debe ser implementado');
    }

    /**
     * Obtiene el estado de conexión
     * @returns {boolean} True si está conectado
     */
    isConnected() {
        throw new Error('Método isConnected() debe ser implementado');
    }

    /**
     * Notifica un cambio a otros peers
     * @param {string} event - Tipo de evento
     * @param {Object} data - Datos del evento
     */
    notifyPeers(event, data) {
        throw new Error('Método notifyPeers() debe ser implementado');
    }
}
