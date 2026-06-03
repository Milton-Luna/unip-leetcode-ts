# LeetCode Problems — TypeScript

Solución de problemas LeetCode implementados en TypeScript.

## Integrantes

- Josse Daniel Yela Ordoñez
- Milton Ramiro Luna Chasoy
- Jhoan David Malua Luna

## Problemas resueltos

| # | Problema | Archivo |
|---|----------|---------|
| 01 | Two Sum | `01-two-sum.ts` |
| 02 | Add Two Numbers | `02-add-two-numbers.ts` |
| 03 | Longest Substring Without Repeating Characters | `03-longest-substring-without-repeating-characters.ts` |
| 05 | Longest Palindromic Substring | `04-longest-palindromic-substring.ts` |
| 06 | Zigzag Conversion | `05-zigzag-conversion.ts` |
| 07 | Reverse Integer | `06-reverse-integer.ts` |
| 08 | String to Integer (atoi) | `07-string-to-integer(atoi).ts` |
| 09 | Palindrome Number | `08-palindrome-number.ts` |
| 11 | Container With Most Water | `09-container-with-most-water.ts` |
| 12 | Integer to Roman | `10-integer-to-roman.ts` |
| 13 | Integer to Roman | `11-roman-to-integer.ts` |
| 14 | Integer to Roman | `12-longest-common-prefix.ts` |
| 15 | Integer to Roman | `13-3sum.ts` |
| 16 | Integer to Roman | `14-3sum-closest.ts` |
| 17 | Integer to Roman | `15-letter-combinations-of-a-phone-number.ts` |

## Cómo ejecutar

### Requisitos previos

Tener instalado [Node.js](https://nodejs.org/) y TypeScript:

```bash
npm install -g typescript
```

### Opción 1 — Compilar y ejecutar (recomendado)

```bash
tsc <archivo>.ts --target ES6
node <archivo>.js
```

Ejemplo:

```bash
tsc 01-two-sum.ts --target ES6
node 01-two-sum.js
```

### Opción 2 — ts-node

```bash
npm install -g ts-node
ts-node <archivo>.ts
```

> **Nota:** en algunos entornos Windows, `ts-node` puede no mostrar output en la terminal. En ese caso usar la Opción 1.