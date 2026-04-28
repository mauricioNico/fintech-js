export class Fintech {
    constructor(nombre) {
        this.nombre = nombre;
        this.clientes = [];
    }

    agregarCliente(cliente) {
        if (!cliente) {
            throw new Error("Cliente inválido.");
        }

        this.clientes.push(cliente);
    }

    buscarClientePorDni(dni) {
        return this.clientes.find(cliente => cliente.dni === dni) || null;
    }
}