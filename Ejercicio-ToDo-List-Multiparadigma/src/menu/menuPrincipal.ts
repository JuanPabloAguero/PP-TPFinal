// menu/menuPrincipal.ts

import { Tarea } from '../modelos/Tarea.ts';
import { agregarTarea } from '../operaciones/agregarTarea.ts';
import { verTareas, buscarTarea } from '../operaciones/verTareas.ts';
import { eliminarTarea } from '../operaciones/eliminarTarea.ts';
import { mostrarEstadisticas } from '../reportes/mostrarEstadisticas.ts';
import { mostrarInformes } from '../reportes/mostrarInformes.ts';
import { GestorArchivos } from '../servicios/GestorArchivos.ts';
import { ordenarPorTitulo } from '../logica/GestorLogica.ts';
import promptSync from 'prompt-sync';

const prompt = promptSync({ sigint: true });
const gestorArchivos = new GestorArchivos();

export function menuPrincipal(): void {
    // Carga inicial de datos (Persistencia)
    console.log("Cargando tareas...");
    let tareas: readonly Tarea[] = gestorArchivos.cargar();

    // ORDENACIÓN INICIAL: Asegura que la lista cargada empiece ordenada.
    tareas = ordenarPorTitulo(tareas);

    let opcion: string;
    let nuevoEstado: readonly Tarea[] = tareas; // Variable temporal para el resultado de la operación

    do {
        console.log("\n--- GESTOR DE TAREAS ---");
        console.log("[1] Ver tareas");
        console.log("[2] Buscar tarea");
        console.log("[3] Agregar tarea");
        console.log("[4] Eliminar tarea");
        console.log("[5] Ver estadísticas");
        console.log("[6] Informes (Vencidas / Prioridad alta)");
        console.log("[0] Guardar y salir");

        opcion = prompt("Opción: ");

        switch(opcion) {
            case "1":
                nuevoEstado = verTareas(tareas);
                break;
            case "2":
                nuevoEstado = buscarTarea(tareas);
                break;
            case "3":
                nuevoEstado = agregarTarea(tareas);
                break;
            case "4":
                nuevoEstado = eliminarTarea(tareas);
                break;
            case "5":
                mostrarEstadisticas(tareas);
                nuevoEstado = tareas; // No modifica el estado, mantiene el estado y evita la reordenación posterior.
                break;
            case "6":
                mostrarInformes(tareas);
                nuevoEstado = tareas; // No modifica el estado
                break;
            case "0":
                gestorArchivos.guardar(tareas); // Persistencia al salir 
                console.log("¡Hasta pronto! 👋");
                break;
            default:
                console.log("Opción inválida");
                nuevoEstado = tareas;
        }

        // ORDENACIÓN DESPUÉS DE LA OPERACIÓN
        if (opcion !== "0") {
            // El chequeo 'nuevoEstado !== tareas' verifica si hubo una modificación real
            if (nuevoEstado !== tareas) {
                // Hubo modificación, ordenamos y reasignamos
                tareas = ordenarPorTitulo(nuevoEstado);
            } else {
                // No hubo modificación (casos 5, 6 o default), simplemente mantenemos el valor
                tareas = nuevoEstado;
            }
        }

    } while(opcion !== "0")
}