/**
 * Configuración de Supabase
 * 
 * Este archivo centraliza la configuración de la conexión con Supabase.
 * Principio aplicado: Single Responsibility Principle (SRP)
 * - Responsabilidad única: Gestionar la configuración de Supabase
 */

export class SupabaseConfig {
    static #instance = null;
    #client = null;

    constructor() {
        if (SupabaseConfig.#instance) {
            return SupabaseConfig.#instance;
        }

        this.#initializeClient();
        SupabaseConfig.#instance = this;
    }

    /**
     * Inicializa el cliente de Supabase con las credenciales
     * @private
     */
    #initializeClient() {
        const SUPABASE_URL = 'https://afiiwdcqmbwjkkfpbodj.supabase.co';
        const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFmaWl3ZGNxbWJ3amtrZnBib2RqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI3MDk3NDEsImV4cCI6MjA4ODI4NTc0MX0.hg0V4CmLsMtN2tnug9Ltht5htFO6Q2GsupwWucy2zaE';

        if (!window.supabase) {
            throw new Error('Supabase client no está cargado. Asegúrate de incluir el CDN de Supabase.');
        }

        this.#client = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    }

    /**
     * Obtiene la instancia del cliente de Supabase
     * @returns {Object} Cliente de Supabase
     */
    getClient() {
        if (!this.#client) {
            throw new Error('Cliente de Supabase no inicializado');
        }
        return this.#client;
    }

    /**
     * Obtiene una instancia singleton de SupabaseConfig
     * @returns {SupabaseConfig}
     */
    static getInstance() {
        if (!SupabaseConfig.#instance) {
            SupabaseConfig.#instance = new SupabaseConfig();
        }
        return SupabaseConfig.#instance;
    }
}
