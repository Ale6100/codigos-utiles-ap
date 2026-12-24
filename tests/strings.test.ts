import { afterEach, describe, expect, it, vi } from "vitest";
import {
    esStringNumerico,
    stringAleatorio,
    superTrim,
    tieneCaracterEspecial,
    tieneMayuscula,
    tieneNumero,
    unirStrings,
} from "../src/strings.js";

afterEach(() => {
    vi.restoreAllMocks();
});

describe("stringAleatorio", () => {
    it("genera un string cuya longitud está entre a y b inclusive", () => {
        const fijo = stringAleatorio(5, 5);
        expect(typeof fijo).toBe("string");
        expect(fijo).toHaveLength(5);

        vi.spyOn(Math, "random").mockReturnValue(0);
        expect(stringAleatorio(3, 8)).toHaveLength(3);
    });

    it("lanza error si a o b no son naturales o si a > b", () => {
        expect(() => stringAleatorio(0, 5)).toThrow(Error);
        expect(() => stringAleatorio(-1, 5)).toThrow(Error);
        expect(() => stringAleatorio(1.5, 5)).toThrow(Error);
        expect(() => stringAleatorio(6, 3)).toThrow(Error);
        expect(() => stringAleatorio("3" as unknown as number, 5)).toThrow(Error);
    });
});

describe("superTrim", () => {
    it("recorta extremos y colapsa múltiples espacios, tabs y saltos de línea", () => {
        expect(superTrim("     Juan     Pérez de  los      Quinotos ")).toBe("Juan Pérez de los Quinotos");
        expect(superTrim("  hola\t\t\nmundo   ")).toBe("hola mundo");
        expect(superTrim("   ")).toBe("");
    });

    it("lanza TypeError si el argumento no es string", () => {
        expect(() => superTrim(123 as unknown as string)).toThrow(TypeError);
    });
});

describe("tieneMayuscula", () => {
    it("detecta mayúsculas en ASCII y Unicode (acentos, griego)", () => {
        expect(tieneMayuscula("Hola")).toBe(true);
        expect(tieneMayuscula("árbol Á")).toBe(true);
        expect(tieneMayuscula("gamma mayúscula: Γ")).toBe(true);
        expect(tieneMayuscula("hola mundo 123!")).toBe(false);
        expect(tieneMayuscula("")).toBe(false);
    });

    it("lanza TypeError si el argumento no es string", () => {
        expect(() => tieneMayuscula(null as unknown as string)).toThrow(TypeError);
    });
});

describe("tieneCaracterEspecial", () => {
    it("detecta puntuación, símbolos y caracteres de control, pero ignora espacios", () => {
        expect(tieneCaracterEspecial("gamma mayúscula: Γ")).toBe(true);
        expect(tieneCaracterEspecial("precio $100")).toBe(true);
        expect(tieneCaracterEspecial("hola\nmundo")).toBe(true);
        expect(tieneCaracterEspecial("hola mundo 123")).toBe(false);
        expect(tieneCaracterEspecial("")).toBe(false);
    });

    it("lanza TypeError si el argumento no es string", () => {
        expect(() => tieneCaracterEspecial(123 as unknown as string)).toThrow(TypeError);
    });
});

describe("tieneNumero", () => {
    it("detecta si existe al menos un dígito en el string", () => {
        expect(tieneNumero("abc123")).toBe(true);
        expect(tieneNumero("0")).toBe(true);
        expect(tieneNumero("solo letras!")).toBe(false);
        expect(tieneNumero("")).toBe(false);
    });

    it("lanza TypeError si el argumento no es string", () => {
        expect(() => tieneNumero(42 as unknown as string)).toThrow(TypeError);
    });
});

describe("esStringNumerico", () => {
    it("acepta enteros, decimales y negativos, y rechaza vacíos, espacios en blanco, no finitos y texto", () => {
        expect(esStringNumerico("123")).toBe(true);
        expect(esStringNumerico("123.11")).toBe(true);
        expect(esStringNumerico("-42.5")).toBe(true);
        expect(esStringNumerico("asdyu513asoidh")).toBe(false);
        expect(esStringNumerico(" 512 ")).toBe(false);
        expect(esStringNumerico("\t")).toBe(false);
        expect(esStringNumerico("\n512")).toBe(false);
        expect(esStringNumerico("Infinity")).toBe(false);
        expect(esStringNumerico("")).toBe(false);
    });

    it("lanza TypeError si el argumento no es string", () => {
        expect(() => esStringNumerico(123 as unknown as string)).toThrow(TypeError);
    });
});

describe("unirStrings", () => {
    it("concatena strings no vacíos filtrando null, undefined y vacíos, o devuelve nonValue", () => {
        expect(unirStrings(["hola", "mundo"], "sin datos")).toBe("hola mundo");
        expect(unirStrings([null, undefined, "", "hola", "mundo"], "sin datos")).toBe("hola mundo");
        expect(unirStrings([], "sin datos")).toBe("sin datos");
        expect(unirStrings([null, undefined, ""], "sin datos")).toBe("sin datos");
    });

    it("lanza TypeError si el primer argumento no es array o nonValue no es string", () => {
        expect(() => unirStrings("hola" as unknown as string[], "fallback")).toThrow(TypeError);
        expect(() => unirStrings(["hola"], 123 as unknown as string)).toThrow(TypeError);
    });
});
