export class SeguroDeCuenta {
    constructor(nombre, montoCubierto) {
        if (montoCubierto < 0) {
            throw new Error("El monto cubierto no puede ser negativo.");
        }

        this.nombre = nombre;
        this.montoCubierto = montoCubierto;
        this.activo = true;
    }

    desactivar() {
        this.activo = false;
    }
}