// logica/GestorLogica.ts

import { Tarea, type EstadoTarea, type DificultadTarea, type PrioridadTarea } from '../modelos/Tarea.ts';

// FUNCIONES PURAS DE MANEJO DE COLECCIONES (Inmutabilidad)

/**
 * Función Pura: Agrega una Tarea a la colección de tareas.
 * Siempre retorna un nuevo array de tareas, garantizando la inmutabilidad.
 */
export const agregarTareaPura = (tareas: readonly Tarea[], nuevaTarea: Tarea): readonly Tarea[] => {
    return Object.freeze([...tareas, nuevaTarea]); // Usamos el operador spread de desestructuración ([...tareas]) para crear una copia superficial de todas las tareas, agregando la nuevaTarea al final.
};

/**
 * Función Pura (HOF): Actualiza una Tarea en la lista en un índice dado.
 * Usa Array.prototype.map para construir una nueva colección inmutable.
 */
export const actualizarTareaEnLista = (tareas: readonly Tarea[], tareaActualizada: Tarea, indice: number): readonly Tarea[] => {
    // Si la tarea actualizada es exactamente la misma referencia que la tarea original, entonces el método .copiarCon no generó cambios. Retornamos el array original.
    if (tareas[indice] === tareaActualizada) {
        return tareas;
    }
    
    // Inmutabilidad: Crea un nuevo array con el elemento modificado.
    const nuevaLista = tareas.map((tarea, i) => {
        return i === indice ? tareaActualizada : tarea; // En la posición del índice (i === indice), devolvemos la 'tareaActualizada', En el resto devolvemos la 'tarea' original.
    });

    // Congela y retorna el nuevo array.
    return Object.freeze(nuevaLista);
};

/**
 * Función Pura: Verifica si un ID ya existe dentro de la colección de tareas.
 */
export const existeId = (tareas: readonly Tarea[], id: string): boolean => {
    return tareas.some(tarea => tarea.id === id);
};

/**
 * Función Pura: Ordena la colección de tareas únicamente por el título (ascendente/alfabético por defecto).
 * Retorna un nuevo array de tareas, garantizando la inmutabilidad.
 */
export const ordenarPorTitulo = (tareas: readonly Tarea[]): readonly Tarea[] => {
    // 1. Inmutabilidad: Crear una copia superficial del array.
    const tareasCopiadas = [...tareas];

    // 2. Ejecutar el sort sobre la copia.
    tareasCopiadas.sort((a, b) => {
        const tituloA = a.titulo.toLowerCase();
        const tituloB = b.titulo.toLowerCase();

        if (tituloA < tituloB) {
            return -1; // a debe ir antes que b
        }
        if (tituloA > tituloB) {
            return 1; // a debe ir después de b
        }
        return 0; // Títulos iguales: orden de a y b es indiferente
    });

    // 3. Inmutabilidad: Congela el nuevo array y lo retorna.
    return Object.freeze(tareasCopiadas);
};

/**
 * Función Pura: Filtra las tareas cuyo título contiene el texto de búsqueda (sin distinguir mayúsculas/minúsculas).
 * Retorna un nuevo array de tareas, garantizando la inmutabilidad.
 */
export const filtrarPorTitulo = (tareas: readonly Tarea[], texto: string): readonly Tarea[] => {
    // 1. Preparar el texto de búsqueda (convertir a minúsculas y limpiar espacios)
    const textoBusqueda = texto.trim().toLowerCase();

    if (textoBusqueda === "") {
        // Si el texto está vacío, retornamos el array original (inmutable)
        return tareas;
    }

    // 2. Inmutabilidad: Array.prototype.filter() siempre retorna un nuevo array.
    const resultados = tareas.filter(tarea => {
        // Obtenemos el título de la tarea, lo convertimos a minúsculas para la comparación y luego comprobamos si el título incluye el texto de búsqueda.
        return tarea.titulo.toLowerCase().includes(textoBusqueda);
    });

    // 3. Opcional pero recomendado: Congelar el array resultante.
    return Object.freeze(resultados);
};

// -----------------------------------------------------------------
// FUNCIONES IMPURAS DE UTILIDAD (I/O)
// -----------------------------------------------------------------

/**
 * Función Impura: Lista los títulos de las tareas en la consola con un índice numérico.
 * Utilizada para la presentación de resultados al usuario.
 */
export const listarTitulos = (tareas: readonly Tarea[]): void => {
    tareas.forEach((tarea, indice) => {
        console.log(`[${indice + 1}] ${tarea.titulo} - Estado: ${tarea.estado}`);
    });
};

// --- BÚSQUEDAS E INFERENCIAS ---

/**
 * Función Pura: Filtra tareas activas (no eliminadas lógicamente).
 */
export const filtrarTareasActivas = (tareas: readonly Tarea[]): readonly Tarea[] => {
    const resultados = tareas.filter(tarea => !tarea.eliminada);
    return Object.freeze(resultados);
};

/**
 * Función Pura: Filtra las tareas por un nivel de prioridad específico.
 */
export const filtrarPorPrioridad = (tareas: readonly Tarea[], prioridad: PrioridadTarea): readonly Tarea[] => {
    const resultados = tareas.filter(tarea => tarea.prioridad === prioridad);
    return Object.freeze(resultados);
};

/**
 * Función Pura: Filtra las tareas cuya fecha de vencimiento ha pasado.
 */
export const filtrarTareasVencidas = (tareas: readonly Tarea[], fechaReferencia: Date): readonly Tarea[] => {
    // Filtra las tareas que tienen fecha de vencimiento y esa fecha es anterior al momento de la fecha de referencia.
    const resultados = tareas.filter(tarea => {
        return tarea.fechaVencimiento && tarea.fechaVencimiento < fechaReferencia;
    });
    return Object.freeze(resultados);
};

// --- ESTADÍSTICAS  ---

/**
 * Función Pura: Agrupa y cuenta tareas por Estado.
 */
export const contarPorEstado = (tareas: readonly Tarea[]): Record<EstadoTarea, number> => { //Record<K, V> es un tipo de TypeScript que significa: "un objeto cuyas claves son del tipo K (EstadoTarea) y cuyos valores son del tipo V (number)".
    // Método reduce  usado para transformar el array en un único valor (un objeto).
    return tareas.reduce((acc, tarea) => {
        
        // 1. Obtenemos el valor del 'estado' de la tarea actual.
        const estado = tarea.estado;
        
        // 2. Conteo:
        // acc[estado] || 0: Intenta obtener el conteo actual para ese 'estado'. Si la clave 'estado' no existe en 'acc' (es la primera vez que la vemos), el '|| 0' garantiza que el valor inicial sea 0.
        // ... + 1: Incrementa el contador en 1.
        acc[estado] = (acc[estado] || 0) + 1;
        
        // 3. Devolver acumulador (objeto 'acc') modificado para que esté disponible en la siguiente iteración.
        return acc;

    // Valor inicial del acumulador (acc): Un objeto vacío.
    // 'as Record<EstadoTarea, number>' es un casting de TypeScript que asegura que el objeto inicial cumple con el tipo de retorno esperado.
    }, {} as Record<EstadoTarea, number>);
};

/**
 * Función Pura: Agrupa y cuenta tareas por Dificultad.
 */
export const contarPorDificultad = (tareas: readonly Tarea[]): Record<DificultadTarea, number> => {
    return tareas.reduce((acc, tarea) => {
        const dificultad = tarea.dificultad;
        acc[dificultad] = (acc[dificultad] || 0) + 1;
        return acc;
    }, {} as Record<DificultadTarea, number>);
};