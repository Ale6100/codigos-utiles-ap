# codigos-utiles-ap

[![CI](https://github.com/Ale6100/codigos-utiles-ap/actions/workflows/ci.yml/badge.svg)](https://github.com/Ale6100/codigos-utiles-ap/actions/workflows/ci.yml)
[![npm version](https://img.shields.io/npm/v/codigos-utiles-ap?color=cb3837)](https://www.npmjs.com/package/codigos-utiles-ap)
[![npm downloads](https://img.shields.io/npm/dm/codigos-utiles-ap?color=2ea44f&label=descargas)](https://www.npmjs.com/package/codigos-utiles-ap)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.x-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License: ISC](https://img.shields.io/badge/licencia-ISC-0e7490)](./LICENSE)

Colección modular de utilidades en TypeScript (ESM) para trabajar con números, arrays, strings, objetos y funciones auxiliares en Node.js y navegadores. Sin dependencias en tiempo de ejecución y con tipos incluidos.

## Instalación

```bash
npm install codigos-utiles-ap
```

## Uso

### Named imports (recomendado)

```ts
import { obtenerNElementos, superTrim, round } from "codigos-utiles-ap";

const elementos = obtenerNElementos([-50, 0, -3, "40", "josé", true], 3);
const texto = superTrim("   Hola    mundo   "); // "Hola mundo"
const valor = round(12.3456, 2); // 12.35
```

### Importación como espacio de nombres (ESM)

```ts
import * as codigosap from "codigos-utiles-ap";

const divisoresDe12 = codigosap.divisores(12); // [1, 2, 3, 4, 6, 12]
```

### Uso en navegador vía CDN (jsDelivr ESM)

```html
<script type="module">
  import { colorRandom, superTrim } from "https://cdn.jsdelivr.net/npm/codigos-utiles-ap/+esm";

  console.log(colorRandom());
  console.log(superTrim("  Hola   mundo  "));
</script>
```

## API

### Números

| Función | Descripción |
| :--- | :--- |
| `probabilidadDeN(n)` | Recibe un número `n` entre `0` y `100` y devuelve `true` con una probabilidad del `n%`. |
| `numeroAlAzar(num1, num2)` | Devuelve un número aleatorio en el intervalo `[num1, num2)` (`num1 <= num2`). |
| `numeroEnteroAlAzar(num1, num2)` | Devuelve un número entero aleatorio entre `num1` y `num2` (ambos inclusive). |
| `esPar(n)` | Devuelve `true` si `n` es par y `false` en caso contrario. |
| `esDivisor(num1, num2)` | Devuelve `true` si `num2` divide de forma exacta a `num1` (`num2 !== 0`). |
| `divisores(num)` | Devuelve un array con todos los divisores del entero `num`. |
| `factoresMasCercanos(n)` | Devuelve el par `[a, b]` tal que `a * b = n` con `a` y `b` lo más cercanos posibles (`n` natural). |
| `round(n, m)` | Redondea `n` a `m` decimales (`m` entero entre `0` y `100`). |
| `factorial(n)` | Calcula el factorial de un número entero mayor o igual que cero. |

### Arrays

| Función | Descripción |
| :--- | :--- |
| `elementoAlAzar(array)` | Devuelve un elemento aleatorio del array, o `undefined` si está vacío. |
| `mezclarArray(array)` | Devuelve una copia del array con sus elementos mezclados sin mutar el original. |
| `obtenerNElementos(array, n)` | Devuelve un nuevo array con `n` elementos tomados al azar del array original. |
| `arange(origen, final, espaciado = 1)` | Genera un array de números equiespaciados en `[origen, final)` según `espaciado > 0`. |
| `linspace(origen, final, densidad)` | Genera un array con `densidad` números equiespaciados entre `origen` y `final` inclusive. |
| `ubicacionNElementosMasGrandes(array, n)` | Devuelve los índices de los `n` números más grandes del array (incluyendo empates en el límite). |
| `eliminarNumerosYStringsRepetidos(array)` | Elimina duplicados de un array de strings y números (no permite `NaN`). |

### Strings

| Función | Descripción |
| :--- | :--- |
| `stringAleatorio(a, b)` | Genera un string aleatorio cuya longitud está entre los naturales `a` y `b` (`a <= b`). |
| `superTrim(string)` | Quita espacios en los extremos y colapsa espacios consecutivos en un único espacio. |
| `tieneMayuscula(string)` | Indica si el string contiene alguna letra mayúscula (soporta Unicode). |
| `tieneCaracterEspecial(string)` | Indica si el string contiene puntuación, símbolos, marcadores o caracteres de control (ignora espacios). |
| `tieneNumero(string)` | Indica si el string contiene al menos un dígito numérico. |
| `esStringNumerico(string)` | Indica si el string representa exclusivamente un valor numérico sin espacios. |
| `unirStrings(arrayAUnir, nonValue)` | Concatena los strings no vacíos del array separados por espacio, o devuelve `nonValue` si no hay ninguno. |

### Objetos

| Función | Descripción |
| :--- | :--- |
| `crearObjeto(claves, valores)` | Construye un objeto emparejando `claves` y `valores` de igual longitud. |
| `esObjetoLiteral(param)` | Actúa como type guard indicando si el valor es un objeto no nulo y distinto de array. |
| `tieneLasPropiedadesObligatorias(objeto, propiedadesObligatorias)` | Verifica que el objeto tenga todas las propiedades propias indicadas. |
| `tieneSoloLasPropiedadesPermitidas(objeto, propiedadesPermitidas)` | Verifica que el objeto solo contenga propiedades incluidas en la lista permitida. |

### Extras

| Función | Descripción |
| :--- | :--- |
| `colorRandom(options?)` | Devuelve un color `rgb(r, g, b)` aleatorio configurable con `min`, `max` o canales fijos (`red`, `green`, `blue`). |
| `waitFor(time)` | Devuelve una promesa que se resuelve luego de `time` milisegundos. |
| `colorBasadoEnString(input, max)` | Genera de forma determinista un color `rgb(r, g, b)` a partir de `input` con canales entre `0` y `max`. |

## Estructura y desarrollo

El código fuente vive en `src/`, dividido por dominio (`numbers.ts`, `arrays.ts`, `strings.ts`, `objects.ts`, `extras.ts`) y re-exportado desde `src/index.ts`. Los tests unitarios se ubican en `tests/` y se ejecutan con [Vitest](https://vitest.dev/) sin necesidad de servicios externos.

```bash
npm run typecheck # Chequeo de tipos con TypeScript
npm test          # Ejecuta la suite unitaria con Vitest
npm run build     # Compila src/ a dist/ (JS + .d.ts)
```

La integración continua en `.github/workflows/ci.yml` valida `npm ci`, `npm run typecheck`, `npm test` y `npm run build` en cada `push` y `pull_request` sobre `main`. Al subir un tag `v*.*.*`, `.github/workflows/release.yml` publica el paquete en npm mediante Trusted Publishing (OIDC) y crea el Release en GitHub con notas autogeneradas.

## Licencia

[ISC](./LICENSE) © [Alejandro Portaluppi](https://portfolioalejandrop.vercel.app)
