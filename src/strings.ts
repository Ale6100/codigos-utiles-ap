import { numeroEnteroAlAzar } from "./numbers.js";

/**
 * Recibe dos números `a` y `b` (con `a` menor o igual que `b`),
 * devuelve un string con caracteres aleatorios de longitud entre `a` y `b`
 * @param {number} a Límite inferior para la longitud del string (número natural).
 * @param {number} b Límite superior para la longitud del string (número natural).
 * @returns {string} Retorna un string aleatorio de longitud entre `a` y `b`
 * @throws {Error} Si `a` o `b` no son números naturales o si `a > b`
 */
export const stringAleatorio = (a: number, b: number): string => {
    if (!Number.isInteger(a) || !Number.isInteger(b) || a <= 0 || b <= 0) throw new Error(`stringAleatorio debe recibir dos números naturales. Se han recibido ${JSON.stringify(a)} (${typeof a}) y ${JSON.stringify(b)} (${typeof b})`);
    if (a > b) throw new Error(`stringAleatorio: El límite inferior 'a' no puede ser mayor que el límite superior 'b'`);
    const longitud = numeroEnteroAlAzar(a, b);
    const simbolos = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789¡!¿?@#$%&()+-=*,.;:_";
    let stringRandom = "";
    for (let i = 1; i <= longitud; i++) {
        stringRandom += simbolos[Math.floor(simbolos.length * Math.random())];
    }
    return stringRandom
}

/**
 * Recibe un string, devuelve el mismo string sin espacios en blanco en ambos extremos y reemplaza todos los espacios consecutivos por uno solo
 * @param {string} string String cuyos espacios se desea recortar
 * @returns {string} Retorna el string normalizado sin espacios excedentes
 * @throws {TypeError} Si `string` no es un string
 * @example
 * import { superTrim } from "codigos-utiles-ap"
 *
 * superTrim("     Juan     Pérez de  los      Quinotos ") // Retorna "Juan Pérez de los Quinotos"
 */
export const superTrim = (string: string): string => {
    if (typeof string !== "string") throw new TypeError(`superTrim debe recibir un string. Se ha recibido ${JSON.stringify(string)} (${typeof string})`)
    return string.trim().replace(/\s+/g, ' ');
}

/**
 * Recibe un string. Devuelve true si contiene alguna mayúscula, sin importar el idioma de escritura de la letra
 * @param {string} string String que se desea analizar
 * @returns {boolean} Retorna un booleano que indica si el argumento contiene alguna mayúscula
 * @throws {TypeError} Si el argumento no es un string
 * @example
 * import { tieneMayuscula } from "codigos-utiles-ap"
 *
 * tieneMayuscula("gamma mayúscula: Γ") // Retorna true
 * tieneMayuscula("hola mundo") // Retorna false
 */
export const tieneMayuscula = (string: string): boolean => {
    if (typeof string !== "string") throw new TypeError(`tieneMayuscula debe recibir un string. Se ha recibido ${JSON.stringify(string)} (${typeof string})`)
    return /\p{Lu}/u.test(string);
}

/**
 * Recibe un string. Devuelve true si tiene algún carácter de puntuación, símbolo, marcador, control o caracter de formato (no se consideran los espacios en blanco)
 * @param {string} string String que se desea analizar
 * @returns {boolean} Retorna un booleano que indica si el argumento contiene algún caracter especial
 * @throws {TypeError} Si el argumento no es un string
 * @example
 * import { tieneCaracterEspecial } from "codigos-utiles-ap"
 *
 * tieneCaracterEspecial("gamma mayúscula: Γ") // Retorna true
 * tieneCaracterEspecial("hola mundo") // Retorna false (no se consideran los espacios)
 */
export const tieneCaracterEspecial = (string: string): boolean => {
    if (typeof string !== "string") throw new TypeError(`tieneCaracterEspecial debe recibir un string. Se ha recibido ${JSON.stringify(string)} (${typeof string})`)
    return /[\p{P}\p{S}\p{M}\p{C}\p{Cf}]/gu.test(string)
}

/**
 * Recibe un string. Devuelve true si el string tiene algún número y false en caso contrario
 * @param {string} string String que se desea analizar
 * @returns {boolean} Retorna un booleano que indica si el argumento contiene algún caracter numérico
 * @throws {TypeError} Si el argumento no es un string
 */
export const tieneNumero = (string: string): boolean => {
    if (typeof string !== "string") throw new TypeError(`tieneNumero debe recibir un string. Se ha recibido ${JSON.stringify(string)} (${typeof string})`)
    return /\d+/u.test(string)
}

/**
 * Recibe un string. Devuelve true si el string únicamente tiene caracteres numéricos, y false en caso contrario
 * @param {string} string String que se desea analizar
 * @returns {boolean} Retorna un booleano que indica si el argumento está formado por caracteres numéricos
 * @throws {TypeError} Si el argumento no es un string
 * @example
 * import { esStringNumerico } from "codigos-utiles-ap"
 *
 * esStringNumerico("asdyu513asoidh") // Retorna false
 * esStringNumerico("123.11") // Retorna true
 * esStringNumerico(" 512 ") // Retorna false (los espacios en blanco no se deben ignorar)
 */
export const esStringNumerico = (string: string): boolean => {
    if (typeof string !== "string") throw new TypeError(`esStringNumerico debe recibir un string. Se ha recibido ${JSON.stringify(string)} (${typeof string})`)
    return string !== "" && !/\s/.test(string) && Number.isFinite(Number(string));
}

/**
 * Recibe un array de strings y un string. Devuelve un string que es la concatenación de los elementos del array separados por un espacio, o el valor del segundo argumento si el array está vacío o no contiene strings.
 * Nota: Cuando digo "array de strings" también incluyo null y undefined
 * @param {(string | null | undefined)[]} arrayAUnir Array cuyos elementos serán concatenados
 * @param {string} nonValue Valor a retornar si el array está vacío o no contiene strings
 * @throws {TypeError} Si el primer argumento no es un array de strings o si el segundo argumento no es un string
 * @returns {string} Retorna un string con las características mencionadas
 * @example
 * import { unirStrings } from "codigos-utiles-ap"
 *
 * unirStrings(["hola", "mundo"], "no hay elementos") // Retorna "hola mundo"
 * unirStrings([], "no hay elementos") // Retorna "no hay elementos"
 * unirStrings([null, undefined, "hola"], "no hay elementos") // Retorna "hola"
 */
export const unirStrings = (arrayAUnir: (string | null | undefined)[], nonValue: string): string => {
    if (!Array.isArray(arrayAUnir)) throw new TypeError(`unirStrings debe recibir un array. Se ha recibido ${JSON.stringify(arrayAUnir)} (${typeof arrayAUnir})`);
    if (typeof nonValue !== 'string') throw new TypeError(`El segundo parámetro de unirStrings debe ser un string. Se ha recibido ${JSON.stringify(nonValue)} (${typeof nonValue})`);
    if (arrayAUnir.length === 0 || arrayAUnir.every(s => typeof s !== 'string' || s === '')) return nonValue;
    return arrayAUnir.filter(s => typeof s === 'string' && s != '').join(' ');
}
