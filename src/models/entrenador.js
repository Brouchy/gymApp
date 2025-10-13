export class Entrenador {
  constructor({
    entrenadorId,
    nombre,
    telefono,
    email,
    certificacion,
    activo
  }) {
    this.entrenadorId = entrenadorId;
    this.nombre = nombre;
    this.telefono = telefono;
    this.email = email;
    this.certificacion = certificacion;
    this.activo = activo;
  }
}