export interface IActividades{
    actividad: string;
    indicadores: string[];
   }
   
   export interface IConsolidado {
       nombre: string;
       periodoInicio: string;
       periodoFin: string;
       fechaRegistro: string;
       fuente: { id: number | null; nombre: string };
       subIndicadores: ISubIndicador[];
     }
     
     export interface ISubIndicador {
       nombre: string;
       valoresPorAnio: {
         [key: string]: number; // 2024, 2025, _2024_parcial
       };
       variacion: number;
       variacionPorcentual: number;
     }

     export interface ITotalanterior {
      delito: string,
      total: number
     }