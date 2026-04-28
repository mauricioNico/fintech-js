export function LoginComponent(onLogin) {
    const div = document.createElement("div");
    div.className = "contenedor-login";

    div.innerHTML = `
        <h1>Fintech EducacionIT</h1>
        <h2>Ingreso de cliente</h2>

        <div id="mensaje" class="mensaje-error oculto"></div>

        <form id="formLogin">
            <label for="dni">DNI</label>
            <input type="text" id="dni" required>

            <button type="submit">Ingresar</button>
        </form>

        <div class="ayuda">
            <p>Clientes de prueba:</p>
            <p>Juan Pérez: <strong>12345678</strong></p>
            <p>Ana Gómez: <strong>87654321</strong></p>
        </div>
    `;

    const form = div.querySelector("#formLogin");
    const mensaje = div.querySelector("#mensaje");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const dni = div.querySelector("#dni").value;

        try {
            onLogin(dni);
        } catch (error) {
            mensaje.textContent = error.message;
            mensaje.classList.remove("oculto");
        }
    });

    return div;
}