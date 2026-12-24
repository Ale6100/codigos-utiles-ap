import { describe, expect, it } from "vitest";
import * as codigosap from "../src/index.js";

const EXPECTED_EXPORTS = [
    "probabilidadDeN",
    "numeroAlAzar",
    "numeroEnteroAlAzar",
    "esPar",
    "esDivisor",
    "divisores",
    "factoresMasCercanos",
    "round",
    "factorial",
    "elementoAlAzar",
    "mezclarArray",
    "obtenerNElementos",
    "arange",
    "linspace",
    "ubicacionNElementosMasGrandes",
    "eliminarNumerosYStringsRepetidos",
    "stringAleatorio",
    "superTrim",
    "tieneMayuscula",
    "tieneCaracterEspecial",
    "tieneNumero",
    "esStringNumerico",
    "unirStrings",
    "crearObjeto",
    "esObjetoLiteral",
    "tieneLasPropiedadesObligatorias",
    "tieneSoloLasPropiedadesPermitidas",
    "colorRandom",
    "waitFor",
    "colorBasadoEnString",
] as const;

describe("src/index.ts", () => {
    it("re-exporta exactamente todas las funciones públicas esperadas", () => {
        expect(Object.keys(codigosap).sort()).toEqual([...EXPECTED_EXPORTS].sort());
        for (const name of EXPECTED_EXPORTS) {
            expect(typeof codigosap[name]).toBe("function");
        }
    });
});
