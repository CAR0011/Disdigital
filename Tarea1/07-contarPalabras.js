function contarPalabras(palabras) {
  const contador = {};
  for (const palabra of palabras) {
    contador[palabra] = (contador[palabra] || 0) + 1;
  }
  return contador;
}

const palabras = ['hola', 'adiós', 'hola', 'gracias', 'hola', 'gracias'];
const resultado = contarPalabras(palabras);
console.log(resultado);
