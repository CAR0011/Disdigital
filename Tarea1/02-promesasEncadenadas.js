function obtenerUsuario(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const nombre = id === 1 ? 'Juan' : 'María';
      resolve({ id, nombre });
    }, 1000);
  });
}

obtenerUsuario(1)
  .then((usuario1) => {
    console.log(`Primer usuario cargado: ${usuario1.nombre}`);
    return obtenerUsuario(2);
  })
  .then((usuario2) => {
    console.log(`Segundo usuario cargado: ${usuario2.nombre}`);
    console.log('Usuarios cargados: Juan y María');
  })
  .catch((error) => console.error('Error al cargar usuarios:', error));
