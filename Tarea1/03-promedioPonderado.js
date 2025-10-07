function promedioPonderado(notas) {
  let suma = 0;
  for (const n of notas) {
    suma += n.valor * n.peso;
  }
  return suma;
}

const notas = [
  { valor: 90, peso: 0.5 },
  { valor: 80, peso: 0.3 },
  { valor: 70, peso: 0.2 }
];

const resultado = promedioPonderado(notas);
console.log(resultado);
