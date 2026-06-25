/** Rutas locales de imágenes en public/assets/recintos/ */
export function imagenRecinto(
  id: string,
  extras: string[] = []
): { imagen: string; imagenes: string[] } {
  const principal = `assets/recintos/${id}.jpg`;
  const imagenes = [principal, ...extras.map((name) => `assets/recintos/${name}`)];
  return { imagen: principal, imagenes };
}
