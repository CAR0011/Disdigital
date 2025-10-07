function agruparPorPropiedad(arreglo, propiedad) {
  const resultado = {};

  for (const elemento of arreglo) {
    const clave = elemento[propiedad];

    if (!resultado[clave]) {
      resultado[clave] = [];
    }
    resultado[clave].push(elemento);
  }
  return resultado;
}

const datos = [
  { categoria: 'fruta', nombre: 'manzana' },
  { categoria: 'verdura', nombre: 'zanahoria' },
  { categoria: 'fruta', nombre: 'banana' },
  { categoria: 'verdura', nombre: 'lechuga' }
];

const resultado = agruparPorPropiedad(datos, 'categoria');
console.log(resultado);
