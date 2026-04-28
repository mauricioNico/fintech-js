export class Cliente {
    constructor(nombre, apellido, dni, email, telefono) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.dni = dni;
        this.email = email;
        this.telefono = telefono;
        this.cuenta = null;
    }

    asignarCuenta(cuenta) {
        if (!cuenta) {
            throw new Error("La cuenta no puede ser nula.");
        }

        this.cuenta = cuenta;
    }

    obtenerNombreCompleto() {
        return `${this.nombre} ${this.apellido}`;
    }
}