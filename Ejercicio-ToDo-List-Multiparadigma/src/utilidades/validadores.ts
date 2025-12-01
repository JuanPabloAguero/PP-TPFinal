// utilidades/validadores.ts

import type { EstadoTarea, DificultadTarea, PrioridadTarea } from "../modelos/Tarea.ts";

// ------------------------------------------------------------
// VALIDACIÓN GENERAL DE STRINGS
// ------------------------------------------------------------

/**
 * Función Pura: Valida que el título sea no vacío (sin espacios) y <= 100 caracteres.
 */
export const validarTitulo = (titulo: string): boolean => {
    return titulo.trim() !== "" && titulo.length <= 100;
};

/**
 * Función Pura: Valida que la descripción sea <= 500 caracteres.
 */
export const validarDescripcion = (descripcion: string): boolean => {
    return descripcion.length <= 500;
};

// ------------------------------------------------------------
// MAPEO Y CONVERSIÓN DE TIPOS
// ------------------------------------------------------------

/**
 * Función Pura: Intenta mapear el input a un EstadoTarea válido.
 */
export const mapearEstado = (input: string): EstadoTarea | null => {
    const estadosValidos: { [key: string]: EstadoTarea } = { 
        "P": "Pendiente", 
        "E": "En curso", 
        "T": "Terminada", 
        "C": "Cancelada" 
    };

    const estadoKey: string = input.trim().toUpperCase();
    return estadosValidos[estadoKey] || null;
};

/**
 * Función Pura: Intenta mapear el input a una DificultadTarea válida.
 */
export const mapearDificultad = (input: string): DificultadTarea | null => {
    const dificultadesValidas: { [key: string]: DificultadTarea } = { 
        "1": "Fácil", 
        "2": "Medio", 
        "3": "Difícil" 
    };
    
    return dificultadesValidas[input.trim()] || null;
};

/**
 * Función Pura: Intenta mapear el input a una PrioridadTarea válida.
 */
export const mapearPrioridad = (input: string): PrioridadTarea | null => {
    const prioridadesValidas: { [key: string]: PrioridadTarea } = { 
        "1": "Baja", 
        "2": "Media", 
        "3": "Alta" 
    };
    
    return prioridadesValidas[input.trim()] || null;
};

// ------------------------------------------------------------
// PARSEO DE FECHA (Función Pura)
// ------------------------------------------------------------

/**
 * Función Pura: Intenta parsear un string DD/MM/YYYY a un objeto Date.
 */
export const parsearFecha = (input: string): Date | null => {
    if (input.trim() === "") {
        return null;
    }
    
    const partesFecha: string[] = input.split("/");
    if (partesFecha.length !== 3) {
        return null;
    }
    
    // Convierte cada parte (Día, Mes, Año) de cadena a número entero, usando la base 10 (decimal). 
    // Usar el operador de aserción no nula (!) para indicar a TypeScript que confiamos en el check de longitud, porque se acaba de verificar que partesFecha.length es 3
    const dia = parseInt(partesFecha[0]!, 10); // 10: segundo argumento de parseInt (radix o base numérica). Especifica que la cadena debe ser interpretada como un número en el sistema decimal (base 10).
    const mes = parseInt(partesFecha[1]!, 10);
    const anio = parseInt(partesFecha[2]!, 10);

    // Validación de que sean números
    if (isNaN(dia) || isNaN(mes) || isNaN(anio) || mes < 1 || mes > 12) {
        return null;
    }

    // Crea el objeto Date (mes es 0-indexado)
    const fechaTemp: Date = new Date(anio, mes - 1, dia);

    // Valida la coherencia de la fecha
    if (fechaTemp.getFullYear() !== anio || fechaTemp.getMonth() !== mes - 1 || fechaTemp.getDate() !== dia) {
        return null;
    }
    
    return fechaTemp;
};