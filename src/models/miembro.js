export class Miembro {
    constructor({id, nombre,dni, direccion, telefono, fechaNacimiento, foto, tipoMiembro, entrenador}) {
        this.id = id;
        this.nombre = nombre;
        this.dni=dni
        this.direccion = direccion;
        this.telefono = telefono;
        this.fechaNacimiento = fechaNacimiento;
        this.foto = foto;
        this.tipoMiembro = tipoMiembro;
        this.entrenador = entrenador;
    }

}