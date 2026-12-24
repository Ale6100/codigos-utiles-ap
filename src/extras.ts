/**
 * Retorna un color RGB al azar
 * @param {Object} options Opciones para generar el color
 * @param {number} options.min Valor mínimo para los componentes RGB (por defecto 0)
 * @param {number} options.max Valor máximo para los componentes RGB (por defecto 255)
 * @param {number} options.red Valor fijo para el componente rojo, anula la generación aleatoria
 * @param {number} options.green Valor fijo para el componente verde, anula la generación aleatoria
 * @param {number} options.blue Valor fijo para el componente azul, anula la generación aleatoria
 * @returns {`rgb(${number}, ${number}, ${number})`} String con formato "rgb(red, green, blue)" donde cada componente es un entero entre min y max
 */
export const colorRandom = ({
  min = 0,
  max = 255,
  red,
  green,
  blue
}: {
  min?: number;
  max?: number;
  red?: number;
  green?: number;
  blue?: number;
} = {}): `rgb(${number}, ${number}, ${number})` => {
  const validarEnteroEnRango = (nombre: string, valor: number, rangoMin: number, rangoMax: number) => {
    if (!Number.isInteger(valor) || valor < rangoMin || valor > rangoMax) {
      throw new Error(`${nombre} debe ser un número entero entre ${rangoMin} y ${rangoMax}. Se recibió ${valor}`);
    }
  };

  validarEnteroEnRango("min", min, 0, 255);
  validarEnteroEnRango("max", max, 0, 255);

  if (min > max) {
    throw new Error(`El valor mínimo debe ser menor o igual al máximo. Se recibió min: ${min}, max: ${max}`);
  }

  if (red != null) validarEnteroEnRango("red", red, 0, 255);
  if (green != null) validarEnteroEnRango("green", green, 0, 255);
  if (blue != null) validarEnteroEnRango("blue", blue, 0, 255);

  const randomInt = () => Math.floor(Math.random() * (max - min + 1)) + min;
  return `rgb(${red ?? randomInt()}, ${green ?? randomInt()}, ${blue ?? randomInt()})`;
};

/**
 * Hace que tu código asincrónico espere un tiempo (en milisegundos) que le pases como parámetro antes de continuar la ejecución
 * @param {number} time Tiempo de espera en milisegundos
 * @returns {Promise<void>} Una promesa que se resuelve cuando se cumple el tiempo de espera
 * @throws {Error} Si el parámetro `time` no es un número positivo.
 * @example
 * import { waitFor } from "codigos-utiles-ap"
 *
 * const funcionDeEjemplo = async () => {
 *     await waitFor(3000) // Espera 3 segundos antes de continuar
 * }
 */
export const waitFor = (time: number): Promise<void> => {
    if (typeof time !== "number" || time < 0) throw new Error(`waitFor debe recibir un número positivo (en milisegundos). Se ha recibido ${JSON.stringify(time)} (${typeof time})`)
    return new Promise(resolve => setTimeout(resolve, time))
}

/**
 * Retorna un color RGB basado en un string de entrada
 * @param {string} input String que determina el color generado
 * @param {number} max El valor máximo que puede tomar cada componente de color
 * @throws {TypeError} Si `input` no es un string
 * @throws {Error} Si `max` no es un número entero entre 0 y 255
 * @returns {`rgb(${number}, ${number}, ${number})`} Retorna un string con el formato "rgb(red, green, blue)" donde cada componente es un entero entre 0 y `max`
 */
export const colorBasadoEnString = (input: string, max: number): `rgb(${number}, ${number}, ${number})` => {
    if (typeof input !== 'string') throw new TypeError(`colorBasadoEnString debe recibir un string. Se ha recibido ${JSON.stringify(input)} (${typeof input})`);
    if (!Number.isInteger(max) || max < 0 || max > 255) throw new Error(`colorBasadoEnString debe recibir un número entero entre 0 y 255 como segundo parámetro. Se ha recibido ${JSON.stringify(max)} (${typeof max})`);

    const hash = Array.from(input).reduce((acc, ch) => acc * 31 + ch.codePointAt(0)!, 0);

    const divisor = max + 1;

    const red = (hash * 37) % divisor;
    const green = (hash * 53) % divisor;
    const blue = (hash * 67) % divisor;
    return `rgb(${red}, ${green}, ${blue})`;
};
