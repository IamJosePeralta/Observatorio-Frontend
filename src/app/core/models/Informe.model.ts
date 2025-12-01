export interface IDetalleInforme {
    idInforme?: number;
    nombre: string;
    descripcion: string;
    accesoPublico: boolean;
    urlArchivo: string;
    fechaSubida: string;
}

export interface IInforme{
  nombre: string;
  descripcion: string;
  archivo: File | null;
}