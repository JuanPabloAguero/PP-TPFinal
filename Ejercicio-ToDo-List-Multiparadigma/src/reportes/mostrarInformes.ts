// operaciones/mostrarInformes.ts

import { Tarea } from "../modelos/Tarea.ts";
import { filtrarTareasActivas, filtrarTareasVencidas, filtrarPorPrioridad, listarTitulos } from "../logica/GestorLogica.ts";

/**
 * Función Impura: Muestra informes específicos basados en la lógica de negocio.
 */
export function mostrarInformes(tareas: readonly Tarea[]): readonly Tarea[] {
    console.log("\n--- [6] Informes ---");
    console.log("\n==============================================");
    console.log("📑 INFORMES Y CONSULTAS");
    console.log("==============================================");

    // FILTRO BASE: Trabajar solo con tareas activas para los informes.
    const tareasActivas: readonly Tarea[] = filtrarTareasActivas(tareas);
    
    if (tareasActivas.length === 0) {
        console.log("No hay tareas activas para generar informes.");
        return tareas;
    }

    // --- INFORME 1: Tareas de Prioridad Alta ---
    console.log("\n--- TAREAS DE PRIORIDAD ALTA ---");
    // Usamos el filtro de prioridad con el argumento 'Alta'
    const tareasAlta = filtrarPorPrioridad(tareasActivas, 'Alta'); 

    if (tareasAlta.length > 0) {
        console.log(`Se encontraron ${tareasAlta.length} tareas de prioridad ALTA:`);
        listarTitulos(tareasAlta);
    } else {
        console.log("No hay tareas activas con prioridad Alta.");
    }
    
    // --- INFORME 2: Tareas Vencidas ---
    console.log("\n--- TAREAS VENCIDAS ---");

    // Generamos la fecha actual en esta función impura
    const fechaActual = new Date();

    // Usamos el filtro de tareas vencidas
    const tareasVencidas = filtrarTareasVencidas(tareasActivas, fechaActual);
    
    if (tareasVencidas.length > 0) {
        console.log(`Se encontraron ${tareasVencidas.length} tareas VENCIDAS:`);
        listarTitulos(tareasVencidas);
    } else {
        console.log("No hay tareas activas que estén vencidas.");
    }

    console.log("\n==============================================");
    
    return tareas; // Siempre retorna el estado inmutable original
}