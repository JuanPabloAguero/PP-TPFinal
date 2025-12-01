// modelos/Tarea.ts

export type EstadoTarea = 'Pendiente' | 'En curso' | 'Terminada' | 'Cancelada';
export type DificultadTarea = 'Fácil' | 'Medio' | 'Difícil';
export type PrioridadTarea = 'Baja' | 'Media' | 'Alta';

// INTERFAZ DE DATOS (DTO) para la persistencia JSON
// Se mantiene para la re-hidratación, pero la lógica usa la clase
export interface ITareaDatos {
    id: string; 
    titulo: string;
    descripcion: string;
    estado: EstadoTarea;
    fechaCreacion: string; // El formato JSON estándar solo admite tipos de datos primitivos: string, number, boolean, null, array y object. No existe un tipo de dato "Fecha" en un archivo de texto JSON.
    fechaUltimaEdicion: string;
    fechaVencimiento: string | null;
    dificultad: DificultadTarea;
    prioridad: PrioridadTarea;
    eliminada: boolean;
}

export class Tarea {
    // Propiedades privadas (Encapsulamiento) 
    private _id: string;
    private _titulo: string;
    private _descripcion: string;
    private _estado: EstadoTarea;
    private _fechaCreacion: Date;
    private _fechaUltimaEdicion: Date;
    private _fechaVencimiento: Date | null;
    private _dificultad: DificultadTarea;
    private _prioridad: PrioridadTarea;
    private _eliminada: boolean; // Para soft delete 

    constructor(
        id: string,
        titulo: string,
        descripcion: string = "",
        estado: EstadoTarea = "Pendiente",
        fechaCreacion: Date,
        fechaVencimiento: Date | null = null,
        dificultad: DificultadTarea = "Fácil",
        prioridad: PrioridadTarea = "Baja",
        // Parámetros opcionales para re-hidratación:
        eliminada: boolean = false, 
        fechaUltimaEdicion?: Date // Opcional SOLO para re-hidratación de archivos antiguos
    ) {
        this._id = id;
        this._titulo = titulo;
        this._descripcion = descripcion;
        this._estado = estado;
        this._fechaCreacion = fechaCreacion;
        this._fechaUltimaEdicion = fechaUltimaEdicion || fechaCreacion; // Al crear una tarea, la fecha de edición es la misma que la de creación, sólo se usa fechaUltimaEdicion si se pasa desde el archivo (re-hidratación)
        this._fechaVencimiento = fechaVencimiento;
        this._dificultad = dificultad;
        this._prioridad = prioridad;
        this._eliminada = eliminada;
    }

    // Getters públicos
    get id() { return this._id; }
    get titulo() { return this._titulo; }
    get descripcion() { return this._descripcion; }
    get estado() { return this._estado; }
    get fechaCreacion() { return this._fechaCreacion; }
    get fechaUltimaEdicion() { return this._fechaUltimaEdicion; }
    get fechaVencimiento() { return this._fechaVencimiento; }
    get dificultad() { return this._dificultad; }
    get prioridad() { return this._prioridad; }
    get eliminada() { return this._eliminada; }

    /**
     * MÉTODO PRIVADO: Encapsula la lógica de presentación de la dificultad. (Usando la sintaxis de campo privado con #).
     */
    #obtenerIndicadorDificultad(): string {
        switch (this._dificultad) {
            case "Fácil":
                return "★☆☆";
            case "Medio":
                return "★★☆";
            case "Difícil":
                return "★★★";
            default:
                return "";
        }
    }

    mostrarDetalles(): void {
    const estadoEliminada = this.eliminada ? " 🛑 (ELIMINADA LÓGICAMENTE)" : ""; 
    
    //Formateo de fechas para que sean legibles
    const creacionStr = this.fechaCreacion.toLocaleDateString('es-AR');

    const vencimientoStr = this.fechaVencimiento ? this.fechaVencimiento.toLocaleDateString('es-AR') : "N/A";
    
    // Incluir hora para la última edición
    const edicionStr = this.fechaUltimaEdicion.toLocaleDateString('es-AR') + ' ' + this.fechaUltimaEdicion.toLocaleTimeString('es-AR');
    
    // Obtener el indicador visual para la dificultad
    const indicadorDificultad = this.#obtenerIndicadorDificultad();

    console.log(`\n==============================================`);
    console.log(`📢 Tarea: ${this.titulo}${estadoEliminada}`);
    console.log(`==============================================`);
    console.log(`ID: ${this.id}`);
    console.log(`Descripción: ${this.descripcion || "Sin descripción."}`);
    console.log(`----------------------------------------------`);
    console.log(`Estado: ${this.estado}`);
    console.log(`Dificultad: ${this.dificultad} (${indicadorDificultad})`);
    console.log(`Prioridad: ${this.prioridad}`);
    console.log(`----------------------------------------------`);
    // Se usan las variables formateadas (creacionStr, edicionStr, vencimientoStr) en lugar de los objetos Date sin formato (this._fechaCreacion, etc.)
    console.log(`Fecha de Creación: ${creacionStr}`);
    console.log(`Última Edición: ${edicionStr}`);
    console.log(`Fecha de Vencimiento: ${vencimientoStr}`);
    console.log(`==============================================`);
}

    /**
     * Devuelve una NUEVA instancia de Tarea con las propiedades modificadas.
     * Esto asegura la inmutabilidad de la Clase Tarea (Híbrido OOP/Funcional).
     * Permite "actualizar" sin mutar el objeto original, devolviendo una nueva instancia.
     */
    copiarCon(cambios: Partial<Tarea>): Tarea { // Partial<Tarea> es un tipo de utilidad de TypeScript. Significa que el objeto cambios puede tener cero o más de las propiedades de Tarea, y todas son opcionales. Ejemplo: Si quieres cambiar solo el título, puedes llamar al método con { titulo: 'Nuevo Título' }. No tienes que proporcionar la descripción, el estado, la fecha de vencimiento, etc.
        return new Tarea(
            this._id, // Es único y no debe cambiar, se mantiene el del objeto original.
            cambios.titulo ?? this._titulo, // ??: Utiliza el valor nuevo si se proporcionó, si no, mantiene el valor antiguo.
            cambios.descripcion ?? this._descripcion,
            cambios.estado ?? this._estado,
            this._fechaCreacion, // Nunca debe cambiar, se mantiene la del objeto original.
            cambios.fechaVencimiento ?? this._fechaVencimiento,
            cambios.dificultad ?? this._dificultad,
            cambios.prioridad ?? this._prioridad,
            cambios.eliminada ?? this._eliminada,
            new Date() // Nueva fecha de edición
        );
    }

    // Método para serialización JSON (Cumple con ITareaDatos)
    toJSON(): ITareaDatos {
        return {
            id: this._id,
            titulo: this._titulo,
            descripcion: this._descripcion,
            estado: this._estado,
            fechaCreacion: this._fechaCreacion.toISOString(),
            fechaUltimaEdicion: this._fechaUltimaEdicion.toISOString(),
            fechaVencimiento: this._fechaVencimiento ? this._fechaVencimiento.toISOString() : null,
            dificultad: this._dificultad,
            prioridad: this._prioridad,
            eliminada: this._eliminada
        };
    }
}