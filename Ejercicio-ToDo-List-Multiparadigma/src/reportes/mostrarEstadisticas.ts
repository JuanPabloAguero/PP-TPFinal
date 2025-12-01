// reportes/mostrarEstadisticas.ts

import { Tarea, type EstadoTarea, type DificultadTarea } from "../modelos/Tarea.ts";
import { filtrarTareasActivas, contarPorEstado, contarPorDificultad } from "../logica/GestorLogica.ts"; 

/**
 * Función Impura: Orquesta el cálculo y muestra las estadísticas de las tareas activas.
 */
export function mostrarEstadisticas(tareas: readonly Tarea[]): readonly Tarea[] {
    console.log("\n--- [5] Ver estadísticas ---");
    console.log("\n==============================================");
    console.log("📈 ESTADÍSTICAS DE TAREAS ACTIVAS");
    console.log("==============================================");

    // 1. Filtrar Tareas Activas (Función Pura)
    const tareasActivas: readonly Tarea[] = filtrarTareasActivas(tareas);
    const totalTareas = tareasActivas.length;
    
    // Total de Tareas.
    console.log(`\n✅ Total de tareas activas: ${totalTareas}`);

    if (totalTareas === 0) {
        console.log("No hay tareas activas para generar estadísticas.");
        return tareas;
    }
    
    // ----------------------------------------------------
    // I. Estadísticas por ESTADO
    // ----------------------------------------------------
    console.log("\n--- Distribución por ESTADO ---");
    const conteoEstado = contarPorEstado(tareasActivas);
    
    // Iterar sobre las claves para mostrar cantidad y porcentaje
    // Se asumen todos los estados posibles para el bucle
    const estadosPosibles: EstadoTarea[] = ['Pendiente', 'En curso', 'Terminada', 'Cancelada'];

    estadosPosibles.forEach(estado => {
        const cantidad = conteoEstado[estado] || 0;
        const porcentaje = totalTareas > 0 ? (cantidad / totalTareas) * 100 : 0;
        
        console.log(`  ${estado}:`);
        console.log(`    Cantidad: ${cantidad}`);
        console.log(`    Porcentaje: ${porcentaje.toFixed(2)}%`); // .toFixed(2): Asegura que el porcentaje se muestre con exactamente dos decimales
    });


    // ----------------------------------------------------
    // II. Estadísticas por DIFICULTAD
    // ----------------------------------------------------
    console.log("\n--- Distribución por DIFICULTAD ---");
    const conteoDificultad = contarPorDificultad(tareasActivas);

    // Se asumen todas las dificultades posibles
    const dificultadesPosibles: DificultadTarea[] = ['Fácil', 'Medio', 'Difícil'];

    dificultadesPosibles.forEach(dificultad => {
        const cantidad = conteoDificultad[dificultad] || 0;
        const porcentaje = totalTareas > 0 ? (cantidad / totalTareas) * 100 : 0;
        
        console.log(`  ${dificultad}:`);
        console.log(`    Cantidad: ${cantidad}`);
        console.log(`    Porcentaje: ${porcentaje.toFixed(2)}%`);
    });

    console.log("\n==============================================");
    
    return tareas; // Siempre retorna el estado inmutable original
}