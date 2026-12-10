// Rechaza la promesa si Firebase no responde en el tiempo indicado,
// para mostrar un error en lugar de quedar cargando para siempre.
export function withTimeout(promise, ms = 10000) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => {
      reject(new Error("Tiempo de espera agotado al conectar con Firebase"));
    }, ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}
