// operaciones/verTareas.ts (Función Impura)

import { Tarea } from "../modelos/Tarea.ts";
import { filtrarTareasActivas, filtrarPorTitulo, listarTitulos } from "../logica/GestorLogica.ts";
import { editarTarea } from "./editarTarea.ts";

import promptSync from 'prompt-sync';
const prompt = promptSync({ sigint: true });

// --- Funciones de I/O de Utilidad ---

// Función de utilidad para ver el detalle y editar (reutilizada por verTareas y buscarTarea)
// Es impura por la I/O, pero recibe y retorna el estado inmutable.
export function seleccionarTareaYEditar(tareas: readonly Tarea[], tareasFiltradas: readonly Tarea[]): readonly Tarea[] {
    if (tareasFiltradas.length === 0) {
        return tareas;
    }

    const num: string = prompt("\nIngrese el número de la tarea para ver detalles o presione 0 para volver: ");
    const indiceFiltrado: number = parseInt(num) - 1;

    if (num === "0") {
        return tareas;
    }

    if (isNaN(indiceFiltrado) || indiceFiltrado < 0 || indiceFiltrado >= tareasFiltradas.length) {
        console.log("Número inválido.");
        return tareas;
    }

    const tareaSeleccionada: Tarea = tareasFiltradas[indiceFiltrado] as Tarea;
    
    tareaSeleccionada.mostrarDetalles();

    const opcionDetalle: string = prompt("Si deseas editarla, presione E, o presiona 0 para volver: ");
    
    // Encontrar el índice original en la lista principal
    const indiceReal = tareas.findIndex(t => t.id === tareaSeleccionada.id);

    switch (opcionDetalle.toUpperCase()) {
        case "E":
            // Llama a la función impura de edición, que retornará el nuevo estado.
            return editarTarea(tareas, tareaSeleccionada, indiceReal);
        case "0":
            return tareas;
        default:
            console.log("Opción inválida.");
            return tareas;
    }
}

// --- Operación Principal 1: Ver Tareas ---
// Es impura por la I/O, pero recibe y retorna el estado inmutable.
export function verTareas(tareas: readonly Tarea[]): readonly Tarea[] {
    console.log("\n--- [1] Ver tareas ---");

    if (tareas.length === 0) {
        console.log("No hay tareas para mostrar.");
        return tareas;
    }
    
    // 1. FILTRAR (Función Pura): Obtener solo las tareas activas (no eliminadas)
    const tareasActivas: readonly Tarea[] = filtrarTareasActivas(tareas);
    
    if (tareasActivas.length === 0) {
        console.log("No hay tareas activas para mostrar.");
        return tareas;
    }
    
    console.log(`\n${tareasActivas.length} tareas activas listadas por título:`);
    
    // 3. Listar (Función Impura/I/O)
    listarTitulos(tareasActivas); 

    // 4. Delegar Control: Se pasa el arreglo principal (tareas) y el subconjunto ordenado (tareasOrdenadas).
    return seleccionarTareaYEditar(tareas, tareasActivas);
}

// --- Operación 2: Buscar Tareas ---
export function buscarTarea(tareas: readonly Tarea[]): readonly Tarea[] {
    console.log("\n--- [2] Buscar tarea ---");
    const tituloInput: string = prompt("Introduce parte del título de una tarea para buscarla: ");
    
    // 1. Primer filtro (por estado activo):
    const tareasActivas: readonly Tarea[] = filtrarTareasActivas(tareas);

    if (tareasActivas.length === 0) {
        console.log("No hay tareas activas disponibles para buscar.");
        return tareas;
    }

    // 2. Segundo filtro (por título):
    const resultadosActivos: readonly Tarea[] = filtrarPorTitulo(tareasActivas, tituloInput);

    if (resultadosActivos.length === 0) {
        console.log(`No se encontraron tareas activas con el título: "${tituloInput}".`);
        return tareas;
    }

    console.log(`Tareas activas encontradas (${resultadosActivos.length}): `);
    
    // Uso de Función Impura para I/O
    listarTitulos(resultadosActivos); 

    // 3. Delegar Control: Se pasa el arreglo de estado principal (tareas) y el subconjunto filtrado y activo.
    return seleccionarTareaYEditar(tareas, resultadosActivos);
}