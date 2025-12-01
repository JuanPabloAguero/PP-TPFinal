// servicios/GestorArchivos.ts

import fs from 'fs';
import { 
    Tarea, 
    type EstadoTarea, 
    type DificultadTarea, 
    type PrioridadTarea,
    type ITareaDatos // Interfaz para la estructura del archivo
} from '../modelos/Tarea.ts';

// Decisión de Diseño (OOP): Encapsula la I/O
export class GestorArchivos {
    private rutaArchivo: string;

    constructor(ruta: string = 'tareas.json') {
        this.rutaArchivo = ruta;
    }

    /**
     * Guarda la lista de Tareas en el archivo.
     * Usa el método Tarea.toJSON() de cada objeto para obtener una representación JSON.
     */
    guardar(tareas: readonly Tarea[]): void {
        try {
            // El método .toJSON() de la clase Tarea retorna un objeto plano (ITareaDatos)
            const datosParaGuardar = tareas.map(t => t.toJSON()); 
            const data = JSON.stringify(datosParaGuardar, null, 2);
            fs.writeFileSync(this.rutaArchivo, data, 'utf-8');
            console.log("💾 Datos guardados correctamente.");
        } catch (error) {
            console.error("Error al guardar el archivo:", error);
        }
    }

    /**
     * Carga las tareas desde el archivo y re-hidrata los objetos planos a instancias de Tarea.
     */
    cargar(): readonly Tarea[] {
        if (!fs.existsSync(this.rutaArchivo)) {
            return [];
        }
        try {
            const data = fs.readFileSync(this.rutaArchivo, 'utf-8');
            // Parseamos el JSON a un array de objetos planos (ITareaDatos)
            const objetos = JSON.parse(data) as ITareaDatos[]; 
            
            // Mapeamos los objetos planos a instancias de la Clase Tarea (Re-hidratación)
            return objetos.map((obj: ITareaDatos) => new Tarea(
                
                obj.id, // 1. id: string (Obligatorio)
                obj.titulo, // 2. titulo: string
                obj.descripcion, // 3. descripcion: string
                obj.estado as EstadoTarea, // 4. estado: EstadoTarea
                new Date(obj.fechaCreacion), // 5. fechaCreacion: Date (Obligatorio, conversión de string)
                obj.fechaVencimiento ? new Date(obj.fechaVencimiento) : null, // 6. fechaVencimiento: Date | null (Conversión condicional)
                obj.dificultad as DificultadTarea, // 7. dificultad: DificultadTarea
                obj.prioridad as PrioridadTarea, // 8. prioridad: PrioridadTarea
                obj.eliminada, // 9. eliminada: boolean (Parámetro opcional en el constructor)
                new Date(obj.fechaUltimaEdicion) // 10. fechaUltimaEdicion?: Date (Parámetro opcional, para re-hidratar la fecha guardada)
            ));
        } catch (error) {
            console.error("Error al leer/parsear el archivo. Retornando lista vacía.", error);
            return [];
        }
    }
}