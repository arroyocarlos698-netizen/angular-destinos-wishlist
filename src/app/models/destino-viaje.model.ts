export class DestinoViaje {
  constructor(
    public nombre: string,
    public imagenUrl: string,
    public id?: string,
    public votosFavor = 0,
    public votosContra = 0,
  ) {}
}
