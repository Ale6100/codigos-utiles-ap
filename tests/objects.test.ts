import { describe, expect, it } from "vitest";
import {
    crearObjeto,
    esObjetoLiteral,
    tieneLasPropiedadesObligatorias,
    tieneSoloLasPropiedadesPermitidas,
} from "../src/objects.js";

describe("crearObjeto", () => {
    it("crea un objeto emparejando claves y valores por posición", () => {
        const sym = Symbol("id");
        expect(crearObjeto(["a", "b"], [1, 2])).toEqual({ a: 1, b: 2 });
        expect(crearObjeto([], [])).toEqual({});
        expect(crearObjeto([sym], ["valor"])[sym]).toBe("valor");
    });

    it("lanza TypeError si no recibe arrays o si una clave es de tipo object, y Error si difieren en longitud", () => {
        expect(() => crearObjeto("a" as unknown as string[], [1])).toThrow(TypeError);
        expect(() => crearObjeto(["a"], 1 as unknown as number[])).toThrow(TypeError);
        expect(() => crearObjeto(["a", "b"], [1])).toThrow(Error);
        expect(() => crearObjeto([{} as unknown as string], [1])).toThrow(TypeError);
        expect(() => crearObjeto([null as unknown as string], [1])).toThrow(TypeError);
    });
});

describe("esObjetoLiteral", () => {
    it("devuelve true para objetos y false para primitivos, null, arrays y funciones", () => {
        expect(esObjetoLiteral({})).toBe(true);
        expect(esObjetoLiteral({ a: 1 })).toBe(true);
        expect(esObjetoLiteral(null)).toBe(false);
        expect(esObjetoLiteral(undefined)).toBe(false);
        expect(esObjetoLiteral([])).toBe(false);
        expect(esObjetoLiteral("texto")).toBe(false);
        expect(esObjetoLiteral(42)).toBe(false);
        expect(esObjetoLiteral(() => {})).toBe(false);
    });
});

describe("tieneLasPropiedadesObligatorias", () => {
    it("verifica propiedades propias obligatorias permitiendo propiedades extra", () => {
        expect(tieneLasPropiedadesObligatorias({ email: "a@b.com", password: 123 }, ["email", "password"])).toBe(true);
        expect(tieneLasPropiedadesObligatorias({ email: "a@b.com", password: "x", phone: 1 }, ["email", "password"])).toBe(true);
        expect(tieneLasPropiedadesObligatorias({ email: "a@b.com" }, ["email", "password"])).toBe(false);
        expect(tieneLasPropiedadesObligatorias({}, ["toString"])).toBe(false);
    });

    it("lanza error si el objeto o la lista de propiedades son inválidos", () => {
        expect(() => tieneLasPropiedadesObligatorias(null, ["a"])).toThrow(Error);
        expect(() => tieneLasPropiedadesObligatorias([], ["a"])).toThrow(Error);
        expect(() => tieneLasPropiedadesObligatorias({}, [])).toThrow(Error);
        expect(() => tieneLasPropiedadesObligatorias({}, ["  "])).toThrow(Error);
        expect(() => tieneLasPropiedadesObligatorias({}, [123 as unknown as string])).toThrow(Error);
    });
});

describe("tieneSoloLasPropiedadesPermitidas", () => {
    it("permite subconjuntos de las propiedades permitidas y rechaza propiedades extra", () => {
        expect(tieneSoloLasPropiedadesPermitidas({ email: "a@b.com", password: 123 }, ["email", "password"])).toBe(true);
        expect(tieneSoloLasPropiedadesPermitidas({ email: "a@b.com" }, ["email", "password"])).toBe(true);
        expect(tieneSoloLasPropiedadesPermitidas({}, ["email"])).toBe(true);
        expect(tieneSoloLasPropiedadesPermitidas({ email: "a@b.com", phone: 1 }, ["email", "password"])).toBe(false);
    });

    it("lanza error si el objeto o la lista de propiedades son inválidos", () => {
        expect(() => tieneSoloLasPropiedadesPermitidas("no-obj", ["a"])).toThrow(Error);
        expect(() => tieneSoloLasPropiedadesPermitidas({}, [])).toThrow(Error);
        expect(() => tieneSoloLasPropiedadesPermitidas({}, [""])).toThrow(Error);
        expect(() => tieneSoloLasPropiedadesPermitidas({}, [null as unknown as string])).toThrow(Error);
    });
});
