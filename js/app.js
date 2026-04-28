import { Cliente } from "./model/Cliente.js";
import { Cuenta } from "./model/Cuenta.js";
import { Fintech } from "./model/Fintech.js";
import { SeguroDeCuenta } from "./model/SeguroDeCuenta.js";

import { LoginComponent } from "./components/LoginComponent.js";
import { CuentaComponent } from "./components/CuentaComponent.js";

const app = document.querySelector("#app");

const fintech = new Fintech("Fintech EducacionIT");

const seguro1 = new SeguroDeCuenta("Seguro básico", 50000);
const seguro2 = new SeguroDeCuenta("Seguro premium", 100000);

const cuenta1 = new Cuenta("CTA-001", 1000, fintech, seguro1);
const cuenta2 = new Cuenta("CTA-002", 500, fintech, seguro2);

const cliente1 = new Cliente("Juan", "Pérez", "12345678", "juan@mail.com", "1111-1111");
const cliente2 = new Cliente("Ana", "Gómez", "87654321", "ana@mail.com", "2222-2222");

cliente1.asignarCuenta(cuenta1);
cliente2.asignarCuenta(cuenta2);

fintech.agregarCliente(cliente1);
fintech.agregarCliente(cliente2);

let clienteLogueado = null;

function renderizarLogin() {
    app.innerHTML = "";

    const login = LoginComponent((dni) => {
        const cliente = fintech.buscarClientePorDni(dni);

        if (!cliente) {
            throw new Error("DNI incorrecto. Cliente no encontrado.");
        }

        clienteLogueado = cliente;
        renderizarCuenta();
    });

    app.appendChild(login);
}

function renderizarCuenta() {
    app.innerHTML = "";

    const cuenta = CuentaComponent(
        clienteLogueado,
        fintech,
        () => {
            clienteLogueado = null;
            renderizarLogin();
        },
        renderizarCuenta
    );

    app.appendChild(cuenta);
}

renderizarLogin();