function eliminarDuplicados(arr, propiedad) {
  const vistos = new Set();
  return arr.filter(item => {
    if (vistos.has(item[propiedad])) return false;
    vistos.add(item[propiedad]);
    return true;
  });
}

const elementos = [
  { id: 1, nombre: 'A' },
  { id: 2, nombre: 'B' },
  { id: 1, nombre: 'A' }
];

const resultado = eliminarDuplicados(elementos, 'id');
console.log(resultado);
