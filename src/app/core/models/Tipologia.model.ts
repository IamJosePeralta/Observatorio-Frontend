export interface ITipoDelito {
    nombreTipo:string;
    tipologia:string;
  }

  export interface ITipologia {
    tipologia:string;
    delitos: IDelito[];
  }

export interface IDelito {
    id: string;
    nombre: string;
}  