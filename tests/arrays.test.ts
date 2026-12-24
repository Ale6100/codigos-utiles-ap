import { afterEach, describe, expect, it, vi } from "vitest";
import {
    arange,
    elementoAlAzar,
    eliminarNumerosYStringsRepetidos,
    linspace,
    mezclarArray,
    obtenerNElementos,
    ubicacionNElementosMasGrandes,
} from "../src/arrays.js";

afterEach(() => {
    vi.restoreAllMocks();
});

describe("elementoAlAzar", () => {
    it("devuelve un elemento del array o undefined si está vacío", () => {
        vi.spyOn(Math, "random").mockReturnValue(0.5);
        expect(elementoAlAzar(["a", "b", "c", "d"])).toBe("c");
        expect(elementoAlAzar([])).toBeUndefined();
    });

    it("lanza TypeError si el argumento no es un array", () => {
        expect(() => elementoAlAzar("abc" as unknown as string[])).toThrow(TypeError);
        expect(() => elementoAlAzar(null as unknown as unknown[])).toThrow(TypeError);
    });
});

describe("mezclarArray", () => {
    it("conserva los mismos elementos sin mutar el array original", () => {
        const original = [1, "b", 3, 4];
        const snapshot = [...original];
        const resultado = mezclarArray(original);

        expect(original).toEqual(snapshot);
        expect(resultado).not.toBe(original);
        expect(resultado).toHaveLength(original.length);
        expect(resultado).toEqual(expect.arrayContaining(original));
        expect(mezclarArray([])).toEqual([]);
    });

    it("lanza TypeError si el argumento no es un array", () => {
        expect(() => mezclarArray(123 as unknown as number[])).toThrow(TypeError);
    });
});

describe("obtenerNElementos", () => {
    it("devuelve n elementos distintos provenientes del array original sin mutarlo", () => {
        const original = [1, "b", 3, 4, 5];
        const resultado = obtenerNElementos(original, 3);

        expect(original).toEqual([1, "b", 3, 4, 5]);
        expect(resultado).toHaveLength(3);
        expect(new Set(resultado).size).toBe(3);
        resultado.forEach(item => expect(original).toContain(item));
        expect(obtenerNElementos(original, original.length)).toHaveLength(original.length);
    });

    it("lanza TypeError si el primer argumento no es un array y Error si n es inválido", () => {
        expect(() => obtenerNElementos("abc" as unknown as string[], 1)).toThrow(TypeError);
        expect(() => obtenerNElementos([], 1)).toThrow(Error);
        expect(() => obtenerNElementos([1, 2], 0)).toThrow(Error);
        expect(() => obtenerNElementos([1, 2], -1)).toThrow(Error);
        expect(() => obtenerNElementos([1, 2], 1.5)).toThrow(Error);
        expect(() => obtenerNElementos([1, 2], 3)).toThrow(Error);
    });
});

describe("arange", () => {
    it("genera secuencias equiespaciadas sin incluir el extremo final", () => {
        expect(arange(0, 10, 2)).toEqual([0, 2, 4, 6, 8]);
        expect(arange(1, 5)).toEqual([1, 2, 3, 4]);
        expect(arange(0, 1, 0.25)).toEqual([0, 0.25, 0.5, 0.75]);
        expect(arange(5, 5)).toEqual([]);
        expect(arange(10, 2, 1)).toEqual([]);
    });

    it("lanza error si los argumentos no son numéricos o el espaciado no es positivo", () => {
        expect(() => arange("0" as unknown as number, 10)).toThrow(Error);
        expect(() => arange(0, "10" as unknown as number)).toThrow(Error);
        expect(() => arange(0, 10, 0)).toThrow(Error);
        expect(() => arange(0, 10, -2)).toThrow(Error);
    });
});

describe("linspace", () => {
    it("genera la cantidad exacta de valores equiespaciados incluyendo origen y final", () => {
        expect(linspace(0, 10, 5)).toEqual([0, 2.5, 5, 7.5, 10]);
        expect(linspace(-1, 1, 3)).toEqual([-1, 0, 1]);
        expect(linspace(10, 0, 3)).toEqual([10, 5, 0]);
        expect(linspace(3, 9, 1)).toEqual([3]);
    });

    it("lanza error si origen === final, densidad <= 0 o algún argumento no es número", () => {
        expect(() => linspace(5, 5, 3)).toThrow(Error);
        expect(() => linspace(0, 10, 0)).toThrow(Error);
        expect(() => linspace(0, 10, -3)).toThrow(Error);
        expect(() => linspace("0" as unknown as number, 10, 3)).toThrow(Error);
    });
});

describe("ubicacionNElementosMasGrandes", () => {
    it("devuelve los índices de los n mayores valores e incluye empates en el corte sin mutar el array", () => {
        const entrada = [5, 3, 8, 1, 9, 6];
        expect(ubicacionNElementosMasGrandes(entrada, 3)).toEqual([2, 4, 5]);
        expect(entrada).toEqual([5, 3, 8, 1, 9, 6]);
        expect(ubicacionNElementosMasGrandes([1, 3, 4, 0, 3], 2)).toEqual([1, 2, 4]);
    });

    it("lanza TypeError si no es un array de números y Error si n es inválido", () => {
        expect(() => ubicacionNElementosMasGrandes("123" as unknown as number[], 1)).toThrow(TypeError);
        expect(() => ubicacionNElementosMasGrandes([1, "2" as unknown as number], 1)).toThrow(TypeError);
        expect(() => ubicacionNElementosMasGrandes([1, 2], 0)).toThrow(Error);
        expect(() => ubicacionNElementosMasGrandes([1, 2], 3)).toThrow(Error);
        expect(() => ubicacionNElementosMasGrandes([1, 2], 1.2)).toThrow(Error);
    });
});

describe("eliminarNumerosYStringsRepetidos", () => {
    it("elimina duplicados preservando el orden y aceptando arrays vacíos", () => {
        expect(eliminarNumerosYStringsRepetidos([1, "a", 2, "a", 1, 3])).toEqual([1, "a", 2, 3]);
        expect(eliminarNumerosYStringsRepetidos(["a", "b", "a", "c"])).toEqual(["a", "b", "c"]);
        expect(eliminarNumerosYStringsRepetidos([])).toEqual([]);
    });

    it("lanza TypeError si el argumento no es un array o contiene tipos no permitidos o NaN", () => {
        expect(() => eliminarNumerosYStringsRepetidos("abc" as unknown as string[])).toThrow(TypeError);
        expect(() => eliminarNumerosYStringsRepetidos([1, NaN, 2])).toThrow(TypeError);
        expect(() => eliminarNumerosYStringsRepetidos([1, true as unknown as number])).toThrow(TypeError);
        expect(() => eliminarNumerosYStringsRepetidos([1, null as unknown as number])).toThrow(TypeError);
    });
});
