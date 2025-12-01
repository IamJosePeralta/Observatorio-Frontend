export interface IUser {
    
    "identification": string;
    "name": string;
    "lastName": string;
    "email": string;
    "password": string;
    "confirmPassword": string;
    "enabled": boolean;
}

export interface IUserDetalles{
    "identification": string;
    "name": string;
    "lastName": string;
    "email": string;
    "userName": string;
    "enabled": boolean;
}