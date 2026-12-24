import { afterEach, describe, expect, it, vi } from "vitest";
import { colorBasadoEnString, colorRandom, waitFor } from "../src/extras.js";

afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
});

describe("colorRandom", () => {
    it("genera un string rgb válido respetando min, max y canales fijos", () => {
        vi.spyOn(Math, "random").mockReturnValue(0);
        expect(colorRandom()).toBe("rgb(0, 0, 0)");
        expect(colorRandom({ min: 100, max: 200 })).toBe("rgb(100, 100, 100)");
        expect(colorRandom({ min: 10, max: 20, red: 255, blue: 0 })).toBe("rgb(255, 10, 0)");

        vi.spyOn(Math, "random").mockReturnValue(0.999999);
        expect(colorRandom({ min: 10, max: 20 })).toBe("rgb(20, 20, 20)");
    });

    it("lanza error si min > max o si algún valor está fuera de [0, 255] o no es entero", () => {
        expect(() => colorRandom({ min: 200, max: 100 })).toThrow(Error);
        expect(() => colorRandom({ min: -1 })).toThrow(Error);
        expect(() => colorRandom({ max: 256 })).toThrow(Error);
        expect(() => colorRandom({ min: 1.5 })).toThrow(Error);
        expect(() => colorRandom({ red: 300 })).toThrow(Error);
        expect(() => colorRandom({ green: -5 })).toThrow(Error);
        expect(() => colorRandom({ blue: 12.3 })).toThrow(Error);
    });
});

describe("waitFor", () => {
    it("resuelve la promesa tras el tiempo indicado", async () => {
        vi.useFakeTimers();
        let resuelto = false;

        const promesa = waitFor(500).then(() => {
            resuelto = true;
        });

        await vi.advanceTimersByTimeAsync(499);
        expect(resuelto).toBe(false);

        await vi.advanceTimersByTimeAsync(1);
        await promesa;
        expect(resuelto).toBe(true);
    });

    it("acepta 0 ms y lanza error si time es negativo o no numérico", async () => {
        vi.useFakeTimers();
        const promesa = waitFor(0);
        await vi.advanceTimersByTimeAsync(0);
        await expect(promesa).resolves.toBeUndefined();

        expect(() => waitFor(-10)).toThrow(Error);
        expect(() => waitFor("100" as unknown as number)).toThrow(Error);
    });
});

describe("colorBasadoEnString", () => {
    it("es determinista para el mismo string, varía con entradas distintas y respeta max en cada canal", () => {
        const color1 = colorBasadoEnString("usuario@ejemplo.com", 200);
        const color2 = colorBasadoEnString("usuario@ejemplo.com", 200);
        const colorDistinto = colorBasadoEnString("otro-string-distinto", 200);
        expect(color1).toBe(color2);
        expect(color1).not.toBe(colorDistinto);

        const match = color1.match(/^rgb\((\d+), (\d+), (\d+)\)$/);
        expect(match).not.toBeNull();
        const [, r, g, b] = match!;
        expect(Number(r)).toBeGreaterThanOrEqual(0);
        expect(Number(r)).toBeLessThanOrEqual(200);
        expect(Number(g)).toBeGreaterThanOrEqual(0);
        expect(Number(g)).toBeLessThanOrEqual(200);
        expect(Number(b)).toBeGreaterThanOrEqual(0);
        expect(Number(b)).toBeLessThanOrEqual(200);

        expect(colorBasadoEnString("cualquiera", 0)).toBe("rgb(0, 0, 0)");
    });

    it("lanza TypeError si input no es string y Error si max no es entero entre 0 y 255", () => {
        expect(() => colorBasadoEnString(123 as unknown as string, 255)).toThrow(TypeError);
        expect(() => colorBasadoEnString("hola", -1)).toThrow(Error);
        expect(() => colorBasadoEnString("hola", 256)).toThrow(Error);
        expect(() => colorBasadoEnString("hola", 10.5)).toThrow(Error);
        expect(() => colorBasadoEnString("hola", NaN)).toThrow(Error);
        expect(() => colorBasadoEnString("hola", "255" as unknown as number)).toThrow(Error);
    });
});
