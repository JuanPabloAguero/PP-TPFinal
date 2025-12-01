// operaciones/agregarTarea.ts

import { Tarea, type EstadoTarea, type DificultadTarea, type PrioridadTarea } from "../modelos/Tarea.ts";
import { agregarTareaPura, existeId } from "../logica/GestorLogica.ts";
import { 
    validarTitulo, 
    validarDescripcion, 
    mapearEstado, 
    mapearDificultad, 
    mapearPrioridad,
    parsearFecha 
} from "../utilidades/validadores.ts";
import { randomUUID } from 'crypto';

import promptSync from 'prompt-sync';
const prompt = promptSync({ sigint: true });

// Función Impura que gestiona I/O y delega en la función pura para actualizar el estado.
export function agregarTarea(tareas: readonly Tarea[]): readonly Tarea[] {
    console.log("\n--- [3] Agregar tarea ---\n");

    // --- Título ---
    const titulo: string = prompt("Título: ");
    if (!validarTitulo(titulo)) { 
        console.log("Error: Título inválido. Debe tener un máximo de 100 caracteres y no puede estar vacío.");
        return tareas;
    }

    // --- Descripción ---
    const descripcion: string = prompt("Descripción (opcional, máx 500 caracteres): ");
    if (!validarDescripcion(descripcion)) { 
        console.log("Error: Descripción inválida. Debe tener un máximo de 500 caracteres.");
        return tareas;
    }

    // --- Estado ---
    const estadoInput: string = prompt("Estado ([P] Pendiente / [E] En curso / [T] Terminada / [C] Cancelada) / (default Pendiente): ");
    let estado: EstadoTarea = "Pendiente";
    const estadoMapeado = mapearEstado(estadoInput);
    if (estadoMapeado) {
        estado = estadoMapeado;
    } else if (estadoInput.trim() !== "") {
        console.log("Estado inválido. Se establecerá como Pendiente.");
    }

    // --- Fecha de Vencimiento ---
    const fechaInput: string = prompt("Fecha de vencimiento (DD/MM/YYYY) (opcional): ");
    let fechaVencimiento: Date | null = null;
    if (fechaInput.trim() !== "") {
        const fechaParseada = parsearFecha(fechaInput);
        if (fechaParseada) {
            fechaVencimiento = fechaParseada;
        } else {
            console.log("Fecha inválida. Se establecerá como nula.");
        }
    }
    
    // --- Dificultad ---
    const dificultadInput: string = prompt("Dificultad ([1] Fácil / [2] Medio / [3] Difícil) / (default Fácil): ");
    let dificultad: DificultadTarea = "Fácil";
    const dificultadMapeada = mapearDificultad(dificultadInput);
    if (dificultadMapeada) {
        dificultad = dificultadMapeada;
    } else if (dificultadInput.trim() !== "") {
        console.log("Dificultad inválida. Se establecerá como Fácil.");
    }
    
    // --- Prioridad ---
    const prioridadInput: string = prompt("Prioridad ([1] Baja / [2] Media / [3] Alta) / (default Baja): ");
    let prioridad: PrioridadTarea = "Baja";
    const prioridadMapeada = mapearPrioridad(prioridadInput);
    if (prioridadMapeada) {
        prioridad = prioridadMapeada;
    } else if (prioridadInput.trim() !== "") {
        console.log("Prioridad inválida. Se establecerá como Baja.");
    }

    // Generación y validación de id único
    let idUnico: string;
    let esRepetido: boolean;

    do {
        idUnico = randomUUID(); // Genera un ID
        esRepetido = existeId(tareas, idUnico); // Verifica si existe
    } while (esRepetido); // Si existe, repite el bucle para generar otro

    // Generación de la fecha
    const ahora: Date = new Date();

    // 1. Instancia la Clase Tarea (OOP)
    const nuevaTarea: Tarea = new Tarea(
        idUnico, 
        titulo, 
        descripcion, 
        estado, 
        ahora, 
        fechaVencimiento, 
        dificultad,
        prioridad 
        // fechaUltimaEdicion es opcional y se inicializa internamente con 'ahora'
    );

    // 2. Usa la función pura para crear el nuevo array inmutable (Funcional)
    const nuevoEstado = agregarTareaPura(tareas, nuevaTarea);

    console.log(`\n🎉 Tarea "${titulo}" agregada con éxito. ID: ${nuevaTarea.id}`);
    return nuevoEstado; // Retorna el nuevo estado inmutable
}