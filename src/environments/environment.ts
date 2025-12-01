export const environment = {
    production: true,
    apiUrlNet: '/api',
    apiUrlAccount: '/api/Account',
    powerBiUrl: {
        homicidios: 'https://app.powerbi.com/reportEmbed?reportId=2685863f-23d0-41e2-be36-0a36b0d70878&autoAuth=true&ctid=e2bf1c48-1dae-47ba-9808-67da61e2588d',
        delitos: 'https://app.powerbi.com/view?r=eyJrIjoiDELITOS_TOKEN&embed=true',
        denuncias: 'https://app.powerbi.com/view?r=eyJrIjoiDENUNCIAS_TOKEN&embed=true',
        operatividad: 'https://app.powerbi.com/view?r=eyJrIjoiOPERATIVIDAD_TOKEN&embed=true'
    } satisfies Record<'homicidios' | 'delitos' | 'denuncias' | 'operatividad', string>
};
