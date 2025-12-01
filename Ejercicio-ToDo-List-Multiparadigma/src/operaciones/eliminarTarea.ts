// operaciones/eliminarTarea.ts

import { Tarea } from "../modelos/Tarea.ts";
import { filtrarTareasActivas, listarTitulos, actualizarTareaEnLista } from "../logica/GestorLogica.ts";

import promptSync from 'prompt-sync';
const prompt = promptSync({ sigint: true });

/**
 * Función Impura: Permite al usuario seleccionar una tarea activa y marcarla para eliminación lógica.
 */
export function eliminarTarea(tareas: readonly Tarea[]): readonly Tarea[] {
    console.log("\n--- [4] Eliminar Tarea ---");

    // 1. Filtrar: Obtener solo las tareas activas para mostrar.
    const tareasActivas: readonly Tarea[] = filtrarTareasActivas(tareas);

    if (tareasActivas.length === 0) {
        console.log("No hay tareas activas para eliminar.");
        return tareas;
    }

    // 2. Listar: Mostrar las tareas activas numeradas.
    console.log(`\nTareas activas: ${tareasActivas.length}`);
    listarTitulos(tareasActivas);

    // 3. Selección de Índice
    const num: string = prompt("\nIngrese el número de la tarea a ELIMINAR (o presione 0 para cancelar): ");
    const indiceFiltrado: number = parseInt(num) - 1;

    if (num === "0") {
        console.log("Operación cancelada.");
        return tareas;
    }

    if (isNaN(indiceFiltrado) || indiceFiltrado < 0 || indiceFiltrado >= tareasActivas.length) {
        console.log("Número inválido. Operación cancelada.");
        return tareas;
    }

    // 4. Obtener tarea y confirmación
    const tareaSeleccionada: Tarea = tareasActivas[indiceFiltrado] as Tarea;
    
    console.log(`\nSe eliminará lógicamente la tarea: "${tareaSeleccionada.titulo}"`);
    const confirmacion: string = prompt("¿Está seguro que desea eliminar esta tarea? ([S]í / [N]o): ");

    if (confirmacion.toUpperCase() !== "S") {
        console.log("Eliminación cancelada por el usuario.");
        return tareas;
    }

    // 5. Eliminación Lógica (OOP + Funcional)

    // a. OOP: Crear una nueva instancia inmutable con 'eliminada' en true.
    const tareaEliminada = tareaSeleccionada.copiarCon({ eliminada: true });

    // b. Encontrar el índice original en la lista principal (el índice filtrado no sirve para actualizar 'tareas').
    const indiceReal = tareas.findIndex(t => t.id === tareaSeleccionada.id);

    // c. Funcional: Actualizar el estado inmutable.
    const nuevoEstado = actualizarTareaEnLista(tareas, tareaEliminada, indiceReal);

    console.log(`\n✅ Tarea "${tareaSeleccionada.titulo}" eliminada.`);
    return nuevoEstado;
}