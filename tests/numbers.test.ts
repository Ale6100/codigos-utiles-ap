import { afterEach, describe, expect, it, vi } from "vitest";
import {
    divisores,
    esDivisor,
    esPar,
    factorial,
    factoresMasCercanos,
    numeroAlAzar,
    numeroEnteroAlAzar,
    probabilidadDeN,
    round,
} from "../src/numbers.js";

afterEach(() => {
    vi.restoreAllMocks();
});

describe("probabilidadDeN", () => {
    it("devuelve true o false según el umbral respecto a Math.random()", () => {
        vi.spyOn(Math, "random").mockReturnValue(0.39);
        expect(probabilidadDeN(40)).toBe(true);
        expect(probabilidadDeN(38)).toBe(false);
    });

    it("devuelve false con 0 incluso cuando Math.random() es 0, y true con 100", () => {
        vi.spyOn(Math, "random").mockReturnValue(0);
        expect(probabilidadDeN(0)).toBe(false);
        expect(probabilidadDeN(100)).toBe(true);

        vi.spyOn(Math, "random").mockReturnValue(0.999999);
        expect(probabilidadDeN(100)).toBe(true);
    });

    it("lanza error ante valores fuera de rango, NaN o no numéricos", () => {
        expect(() => probabilidadDeN(-1)).toThrow(Error);
        expect(() => probabilidadDeN(101)).toThrow(Error);
        expect(() => probabilidadDeN(NaN)).toThrow(Error);
        expect(() => probabilidadDeN("50" as unknown as number)).toThrow(Error);
    });
});

describe("numeroAlAzar", () => {
    it("retorna un número dentro del rango [num1, num2)", () => {
        vi.spyOn(Math, "random").mockReturnValue(0.5);
        expect(numeroAlAzar(10, 20)).toBe(15);
        expect(numeroAlAzar(-5, 5)).toBe(0);
        expect(numeroAlAzar(7, 7)).toBe(7);
    });

    it("no incluye el extremo superior cuando Math.random() está cerca de 1", () => {
        vi.spyOn(Math, "random").mockReturnValue(0.999999);
        const result = numeroAlAzar(0, 10);
        expect(result).toBeGreaterThanOrEqual(0);
        expect(result).toBeLessThan(10);
    });

    it("lanza error si num1 > num2 o si los argumentos no son números válidos", () => {
        expect(() => numeroAlAzar(10, 5)).toThrow(Error);
        expect(() => numeroAlAzar(NaN, 5)).toThrow(Error);
        expect(() => numeroAlAzar(1, NaN)).toThrow(Error);
        expect(() => numeroAlAzar("1" as unknown as number, 5)).toThrow(Error);
    });
});

describe("numeroEnteroAlAzar", () => {
    it("retorna enteros incluyendo ambos extremos y evita -0", () => {
        const spy = vi.spyOn(Math, "random");

        spy.mockReturnValue(0);
        expect(numeroEnteroAlAzar(1, 5)).toBe(1);
        expect(Object.is(numeroEnteroAlAzar(0, 0), 0)).toBe(true);

        spy.mockReturnValue(0.999999);
        expect(numeroEnteroAlAzar(1, 5)).toBe(5);

        spy.mockReturnValue(0.5);
        expect(numeroEnteroAlAzar(-3, 3)).toBe(0);
    });

    it("lanza error si alguno de los argumentos no es entero o num1 > num2", () => {
        expect(() => numeroEnteroAlAzar(1.5, 5)).toThrow(Error);
        expect(() => numeroEnteroAlAzar(1, 5.2)).toThrow(Error);
        expect(() => numeroEnteroAlAzar(5, 1)).toThrow(Error);
        expect(() => numeroEnteroAlAzar("1" as unknown as number, 5)).toThrow(Error);
    });
});

describe("esPar", () => {
    it("identifica pares, impares, negativos, cero y decimales", () => {
        expect(esPar(0)).toBe(true);
        expect(esPar(2)).toBe(true);
        expect(esPar(-4)).toBe(true);
        expect(esPar(3)).toBe(false);
        expect(esPar(-7)).toBe(false);
        expect(esPar(2.5)).toBe(false);
    });

    it("lanza error si el argumento no es un número finito", () => {
        expect(() => esPar("2" as unknown as number)).toThrow(Error);
        expect(() => esPar(null as unknown as number)).toThrow(Error);
        expect(() => esPar(NaN)).toThrow(Error);
        expect(() => esPar(Infinity)).toThrow(Error);
        expect(() => esPar(-Infinity)).toThrow(Error);
    });
});

describe("esDivisor", () => {
    it("evalúa divisibilidad con enteros positivos, negativos y cero en el dividendo", () => {
        expect(esDivisor(6, 3)).toBe(true);
        expect(esDivisor(7, 3)).toBe(false);
        expect(esDivisor(-12, 4)).toBe(true);
        expect(esDivisor(0, 5)).toBe(true);
    });

    it("lanza TypeError si los argumentos no son números válidos y Error si num2 es cero", () => {
        expect(() => esDivisor(10, 0)).toThrow(Error);
        expect(() => esDivisor(NaN, 2)).toThrow(TypeError);
        expect(() => esDivisor(10, NaN)).toThrow(TypeError);
        expect(() => esDivisor("10" as unknown as number, 2)).toThrow(TypeError);
    });
});

describe("divisores", () => {
    it("devuelve todos los divisores para positivos, negativos, primos, 1 y 0", () => {
        expect(divisores(12)).toEqual([1, 2, 3, 4, 6, 12]);
        expect(divisores(-12)).toEqual([-1, -2, -3, -4, -6, -12]);
        expect(divisores(7)).toEqual([1, 7]);
        expect(divisores(1)).toEqual([1]);
        expect(divisores(0)).toEqual([Infinity, Infinity]);
    });

    it("lanza error si el argumento no es un entero", () => {
        expect(() => divisores(3.5)).toThrow(Error);
        expect(() => divisores(NaN)).toThrow(Error);
        expect(() => divisores("12" as unknown as number)).toThrow(Error);
    });
});

describe("factoresMasCercanos", () => {
    it("devuelve el par de factores más cercanos para compuestos, cuadrados, primos y 1", () => {
        expect(factoresMasCercanos(12)).toEqual([3, 4]);
        expect(factoresMasCercanos(16)).toEqual([4, 4]);
        expect(factoresMasCercanos(7)).toEqual([1, 7]);
        expect(factoresMasCercanos(1)).toEqual([1, 1]);
    });

    it("lanza error si n no es un número natural positivo", () => {
        expect(() => factoresMasCercanos(0)).toThrow(Error);
        expect(() => factoresMasCercanos(-12)).toThrow(Error);
        expect(() => factoresMasCercanos(4.5)).toThrow(Error);
        expect(() => factoresMasCercanos("12" as unknown as number)).toThrow(Error);
    });
});

describe("round", () => {
    it("redondea a la cantidad de decimales indicada, incluyendo 0 decimales y negativos", () => {
        expect(round(12.3456, 2)).toBe(12.35);
        expect(round(16.9982, 3)).toBe(16.998);
        expect(round(12.6, 0)).toBe(13);
        expect(round(1.005, 2)).toBe(1.01);
        expect(round(-3.14159, 2)).toBe(-3.14);
    });

    it("lanza TypeError si no son números y Error si m está fuera de [0, 100] o no es entero", () => {
        expect(() => round("1.23" as unknown as number, 2)).toThrow(TypeError);
        expect(() => round(1.23, "2" as unknown as number)).toThrow(TypeError);
        expect(() => round(1.23, -1)).toThrow(Error);
        expect(() => round(1.23, 101)).toThrow(Error);
        expect(() => round(1.23, 1.5)).toThrow(Error);
    });
});

describe("factorial", () => {
    it("calcula el factorial para 0 y números naturales", () => {
        expect(factorial(0)).toBe(1);
        expect(factorial(1)).toBe(1);
        expect(factorial(3)).toBe(6);
        expect(factorial(5)).toBe(120);
    });

    it("lanza error para negativos, decimales o no numéricos", () => {
        expect(() => factorial(-1)).toThrow(Error);
        expect(() => factorial(2.5)).toThrow(Error);
        expect(() => factorial("5" as unknown as number)).toThrow(Error);
    });
});
