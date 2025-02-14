export interface Extinguisher {
    msg:  string;
    data: ExtinguisherData[];
}

export interface ExtinguisherData {
    id:           number;
    capacity:     number;
    capacityUnit: CapacityUnit;
    description:  string;
    status:       number;
    createdAt:    Date;
    updatedAt:    Date;
    deletedAt:    null;
    Agents:       Agents;
    Brands:       Agents;
}

export interface Agents {
    id:   number;
    name: string;
}

export enum CapacityUnit {
    Kilogramos = "KILOGRAMOS",
    Libras = "LIBRAS",
    Litros = "LITROS",
    Psi = "PSI",
}



export interface Contactos{
    nombre:string,
    tipo_contacto:string,
    email:string,
    phone:string,
    extension:number,
    cellular:string, 
    comentarios:string
}
