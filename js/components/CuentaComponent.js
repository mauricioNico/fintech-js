export function CuentaComponent(cliente, fintech, onLogout, renderizar) {
    const cuenta = cliente.cuenta;

    const div = document.createElement("div");
    div.className = "contenedor";

    div.innerHTML = `
        <div class="encabezado">
            <h1>Panel de Cuenta</h1>
            <button id="btnSalir" class="salir">Cerrar sesión</button>
        </div>

        <section class="tarjeta">
            <h2>Datos del cliente</h2>
            <p><strong>Cliente:</strong> ${cliente.obtenerNombreCompleto()}</p>
            <p><strong>DNI:</strong> ${cliente.dni}</p>
            <p><strong>Email:</strong> ${cliente.email}</p>
        </section>

        <section class="tarjeta saldo">
            <h2>Cuenta</h2>
            <p><strong>Número:</strong> ${cuenta.numeroCuenta}</p>
            <p><strong>Saldo actual:</strong> $${cuenta.saldo}</p>
            <p><strong>Seguro:</strong> ${cuenta.seguroDeCuenta.nombre}</p>
            <p><strong>Monto cubierto:</strong> $${cuenta.seguroDeCuenta.montoCubierto}</p>
        </section>

        <div id="mensaje" class="oculto"></div>

        <section class="operaciones">
            <div class="tarjeta">
                <h2>Depositar</h2>
                <form id="formDepositar">
                    <label>Monto</label>
                    <input type="number" step="0.01" id="montoDeposito" required>
                    <button type="submit">Depositar</button>
                </form>
            </div>

            <div class="tarjeta">
                <h2>Extraer</h2>
                <form id="formExtraer">
                    <label>Monto</label>
                    <input type="number" step="0.01" id="montoExtraccion" required>
                    <button type="submit">Extraer</button>
                </form>
            </div>

            <div class="tarjeta">
                <h2>Transferir</h2>
                <form id="formTransferir">
                    <label>DNI destino</label>
                    <input type="text" id="dniDestino" required>

                    <label>Monto</label>
                    <input type="number" step="0.01" id="montoTransferencia" required>

                    <button type="submit">Transferir</button>
                </form>
            </div>
        </section>

        <section class="tarjeta">
            <h2>Movimientos</h2>
            ${generarTablaMovimientos(cuenta)}
        </section>
    `;

    div.querySelector("#btnSalir").addEventListener("click", onLogout);

    div.querySelector("#formDepositar").addEventListener("submit", (e) => {
        e.preventDefault();

        try {
            const monto = Number(div.querySelector("#montoDeposito").value);
            cuenta.depositar(monto);
            renderizar();
        } catch (error) {
            mostrarMensaje(div, error.message, "error");
        }
    });

    div.querySelector("#formExtraer").addEventListener("submit", (e) => {
        e.preventDefault();

        try {
            const monto = Number(div.querySelector("#montoExtraccion").value);
            cuenta.extraer(monto);
            renderizar();
        } catch (error) {
            mostrarMensaje(div, error.message, "error");
        }
    });

    div.querySelector("#formTransferir").addEventListener("submit", (e) => {
        e.preventDefault();

        try {
            const dniDestino = div.querySelector("#dniDestino").value;
            const monto = Number(div.querySelector("#montoTransferencia").value);

            const clienteDestino = fintech.buscarClientePorDni(dniDestino);

            if (!clienteDestino) {
                throw new Error("No existe un cliente con ese DNI.");
            }

            cuenta.transferir(clienteDestino.cuenta, monto);
            renderizar();
        } catch (error) {
            mostrarMensaje(div, error.message, "error");
        }
    });

    return div;
}

function generarTablaMovimientos(cuenta) {
    if (cuenta.movimientos.length === 0) {
        return `<p>No hay movimientos registrados.</p>`;
    }

    return `
        <table>
            <thead>
                <tr>
                    <th>Tipo</th>
                    <th>Monto</th>
                    <th>Descripción</th>
                    <th>Fecha</th>
                </tr>
            </thead>
            <tbody>
                ${cuenta.movimientos.map(mov => `
                    <tr>
                        <td>${mov.tipo}</td>
                        <td>$${mov.monto}</td>
                        <td>${mov.descripcion}</td>
                        <td>${mov.fecha.toLocaleString()}</td>
                    </tr>
                `).join("")}
            </tbody>
        </table>
    `;
}

function mostrarMensaje(div, texto, tipo) {
    const mensaje = div.querySelector("#mensaje");
    mensaje.textContent = texto;
    mensaje.className = tipo === "error" ? "mensaje-error" : "mensaje-ok";
}