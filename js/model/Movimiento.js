export class Movimiento {
    constructor(tipo, monto, descripcion) {
        if (monto <= 0) {
            throw new Error("El monto debe ser mayor a 0.");
        }

        this.tipo = tipo;
        this.monto = monto;
        this.descripcion = descripcion;
        this.fecha = new Date();
    }
}