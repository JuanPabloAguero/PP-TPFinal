// index.ts

import { menuPrincipal } from "./menu/menuPrincipal.ts";

/**
 * Punto de entrada de la aplicación.
 * * La responsabilidad de gestionar el estado inicial y el ciclo de vida de la aplicación se delega a 'menuPrincipal'.
 */
function main(): void {
    // Iniciamos el menú. El flujo del programa se mantendrá dentro de esta función hasta que el usuario decida salir (opción 0).
    menuPrincipal();
}

// Ejecutar la aplicación
main();