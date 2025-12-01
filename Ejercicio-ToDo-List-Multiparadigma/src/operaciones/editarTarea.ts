// operaciones/editarTarea.ts

import { Tarea } from "../modelos/Tarea.ts";
import { actualizarTareaEnLista } from "../logica/GestorLogica.ts";
import { 
    validarTitulo, 
    validarDescripcion, 
    mapearEstado, 
    mapearDificultad, 
    mapearPrioridad,
    parsearFecha 
} from "../utilidades/validadores.ts"; 

import promptSync from 'prompt-sync';
const prompt = promptSync({ sigint: true });

// Las operaciones impuras reciben el estado y devuelven el nuevo estado.
export function editarTarea(tareas: readonly Tarea[], tareaAEditar: Tarea, indiceReal: number): readonly Tarea[] {
    console.log(`\nEstás editando la tarea: ${tareaAEditar.titulo}`);
    console.log("- Deja el campo en blanco (Enter) para mantener el valor actual.");
    console.log("- Escribe un espacio (' ') y Enter para vaciar atributos opcionales.\n");

    let tareaActual: Tarea = tareaAEditar; // Referencia a la última versión inmutable para I/O

    // --- Título ---
    const tituloInput: string = prompt(`Ingresa el título (actual: ${tareaActual.titulo}): `);
    if (tituloInput.trim() !== "") {
        if (validarTitulo(tituloInput)) { 
            // POO + FUNCIONAL: Usamos .copiarCon para obtener una nueva instancia de Tarea inmutable.
            tareaActual = tareaActual.copiarCon({ titulo: tituloInput });
        } else {
            console.log("Error: Título inválido. Se mantiene el valor anterior.");
        }
    }

    // --- Descripción ---
    const descripcionInput: string = prompt(`Ingresa la descripción (actual: ${tareaActual.descripcion || 'vacía'}): `);
    if (descripcionInput.trim() !== "") {
        if (descripcionInput === ' ') {
            tareaActual = tareaActual.copiarCon({ descripcion: "" });
        } else if (validarDescripcion(descripcionInput)) { 
            tareaActual = tareaActual.copiarCon({ descripcion: descripcionInput });
        } else {
            console.log("Error: Descripción inválida. Se mantiene el valor anterior.");
        }
    }

    // --- Estado ---
    const estadoInput: string = prompt(`Ingresa el estado ([P] Pendiente / [E] En curso / [T] Terminada / [C] Cancelada) (actual: ${tareaActual.estado}): `);
    if (estadoInput.trim() !== "") {
        const estadoMapeado = mapearEstado(estadoInput);
        if (estadoMapeado) {
            tareaActual = tareaActual.copiarCon({ estado: estadoMapeado });
        } else {
            console.log("Estado ingresado no reconocido. Se mantiene el valor anterior.");
        }
    }
    
    // --- Dificultad ---
    const dificultadInput: string = prompt(`Ingresa la dificultad ([1] Fácil / [2] Medio / [3] Difícil) (actual: ${tareaActual.dificultad}): `);
    if (dificultadInput.trim() !== "") {
        const dificultadMapeada = mapearDificultad(dificultadInput);
        if (dificultadMapeada) {
            tareaActual = tareaActual.copiarCon({ dificultad: dificultadMapeada });
        } else {
            console.log("Dificultad ingresada no reconocida. Se mantiene el valor anterior.");
        }
    }
    
    // --- Prioridad ---
    const prioridadInput: string = prompt(`Ingresa la prioridad ([1] Baja / [2] Media / [3] Alta) (actual: ${tareaActual.prioridad}): `);
    if (prioridadInput.trim() !== "") {
        const prioridadMapeada = mapearPrioridad(prioridadInput);
        if (prioridadMapeada) {
            tareaActual = tareaActual.copiarCon({ prioridad: prioridadMapeada });
        } else {
            console.log("Prioridad ingresada no reconocida. Se mantiene el valor anterior.");
        }
    }

    // --- Fecha de Vencimiento ---
    const fechaVencimientoInput: string = prompt(`Ingresa la fecha de vencimiento (DD/MM/YYYY) (actual: ${tareaActual.fechaVencimiento ? tareaActual.fechaVencimiento.toLocaleDateString() : "vacía"}): `);
    if (fechaVencimientoInput.trim() !== "") {
        if (fechaVencimientoInput === ' ') {
            tareaActual = tareaActual.copiarCon({ fechaVencimiento: null });
        } else {
            const fechaParseada = parsearFecha(fechaVencimientoInput);
            if (fechaParseada) {
                tareaActual = tareaActual.copiarCon({ fechaVencimiento: fechaParseada });
            } else {
                console.log("Fecha inválida. Se mantiene el valor anterior.");
            }
        }
    }

    // --- Finalización ---
    // Si tareaActual es diferente de tareaAEditar, se usará la función pura para generar el nuevo array de estado (Funcional)
    const nuevoEstado = actualizarTareaEnLista(tareas, tareaActual, indiceReal);

    if (nuevoEstado === tareas) {
         console.log("\n⚠️ No se detectaron cambios.");
    } else {
         console.log("\n✅ Tarea editada con éxito.");
    }
    
    return nuevoEstado;
}