function modificarPersona(persona, nuevoNombre) {
  const copia = { ...persona };
  copia.nombre = nuevoNombre;
  copia.edad += 1;
  return copia;
}

const persona = { nombre: 'Luis', edad: 30 };
const nuevaPersona = modificarPersona(persona, 'Carlos');
console.log(nuevaPersona);
