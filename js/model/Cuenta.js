import { Movimiento } from "./Movimiento.js";
import { TipoMovimiento } from "./TipoMovimiento.js";

export class Cuenta {
    constructor(numeroCuenta, saldoInicial, fintech, seguroDeCuenta) {
        if (saldoInicial < 0) {
            throw new Error("El saldo inicial no puede ser negativo.");
        }

        this.numeroCuenta = numeroCuenta;
        this.saldo = saldoInicial;
        this.fintech = fintech;
        this.seguroDeCuenta = seguroDeCuenta;
        this.movimientos = [];
    }

    depositar(monto) {
        this.validarMonto(monto);

        this.saldo += monto;

        this.movimientos.push(
            new Movimiento(TipoMovimiento.DEPOSITO, monto, "Depósito en cuenta")
        );
    }

    extraer(monto) {
        this.validarMonto(monto);

        if (monto > this.saldo) {
            throw new Error("Saldo insuficiente.");
        }

        this.saldo -= monto;

        this.movimientos.push(
            new Movimiento(TipoMovimiento.EXTRACCION, monto, "Extracción de cuenta")
        );
    }

    transferir(cuentaDestino, monto) {
        if (!cuentaDestino) {
            throw new Error("Cuenta destino inválida.");
        }

        this.validarMonto(monto);

        if (monto > this.saldo) {
            throw new Error("Saldo insuficiente.");
        }

        this.saldo -= monto;
        cuentaDestino.saldo += monto;

        this.movimientos.push(
            new Movimiento(
                TipoMovimiento.TRANSFERENCIA_ENVIADA,
                monto,
                "Transferencia enviada a " + cuentaDestino.numeroCuenta
            )
        );

        cuentaDestino.movimientos.push(
            new Movimiento(
                TipoMovimiento.TRANSFERENCIA_RECIBIDA,
                monto,
                "Transferencia recibida desde " + this.numeroCuenta
            )
        );
    }

    validarMonto(monto) {
        if (isNaN(monto) || monto <= 0) {
            throw new Error("El monto debe ser mayor a 0.");
        }
    }
}