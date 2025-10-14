export class Miembro {
    constructor({
        miembroId=null,
        tipoDeMiembroId = null,
        entrenadorId = null,
        nombre = '',
        direccion = '',
        telefono = '',
        fechaNacimiento = null,
        foto = '',
        tipoDeMiembro = null,
        entrenador = null,
        email = '',
        eliminado = false
    }) {
        this.miembroId=miembroId,
        this.tipoDeMiembroId = tipoDeMiembroId;  // id del tipo de miembro
        this.entrenadorId = entrenadorId;        // id del entrenador
        this.nombre = nombre;
        this.direccion = direccion;
        this.telefono = telefono;
        this.fechaNacimiento = fechaNacimiento;
        this.foto = foto;
        this.tipoDeMiembro = tipoDeMiembro;      // objeto completo del tipo
        this.entrenador = entrenador;            // objeto completo del entrenador
        this.email = email;
        this.eliminado = eliminado;
    }
}
