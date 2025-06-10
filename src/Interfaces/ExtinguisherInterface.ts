export interface Extinguisher {
    msg: string;
    data: ExtinguisherData[];
}

export interface ExtinguisherData {
    id: number;
    capacity: number;
    capacityUnit: CapacityUnit;
    description: string;
    id_fal?: number,
    status: number;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: null;
    Agents: Agents | null;
    Brands: Agents | null;
}



export interface ResponseReplaceTag {
    msg:  string;
    data?: number;
}


export interface Agents {
    id: number;
    name: string;
}

export enum CapacityUnit {
    Kilogramos = "KILOGRAMOS",
    Libras = "LIBRAS",
    Litros = "LITROS",
    Psi = "PSI",
}



export interface Contactos {
    nombre: string,
    tipo_contacto: string,
    email: string,
    phone: string,
    extension: number,
    cellular: string,
    comentarios: string
}



export interface ExtintorForm {
    labelCode: string,
    phDates: string[],
    extinguisher?:string,
    lastRecharge: string,
    lastMaintenance: string,
    aditionalComment?: string,
    clientLocation: string,
    clientFolio: string,
    manufacturingDate: string,
    status: number,
    idExtinguisher: number,
    idOffice: number,
    idClient: number
}



export interface ClientExtinguisherForm{
    extinguisherLabelCode:string,
    idcliente:number,
    clientextinguisherId:number
}


export interface ResponseExtintor {
    msg: string,

}



export interface ExtinguisherSucursal {
    msg: string;
    data: ExtinguisherSucursalData[];
}

export interface ExtinguisherSucursalData {
    folio?: string;
    id: number;
    tag?: string,
    location?: string,
    id_extintor?: number | null,
    lastService?: string | null
    client_name?:string | null

    manufacturingDate: Date;
    fechafabricacion?:string|null
    clientFolio: string;
    
    clientLocation: string;
    aditionalComment: string;
    lastMaintenance: Date;
    lastRecharge: Date;
    ultimaRecarga?:string | null
    phDates: string;
    status: number;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: null;
    client: Client | null;
    office: Office | null;
    description?:string|null
    extinguisher: Extinguishers | null;
    extinguisherLabel: Extinguisherlabel | null;
    employee: null;
    comentarios?:string| null
}

    
    
   

export interface Extinguishers {
    clientExtinguishers: ClientExtinguisher[];
}


export interface BulkExtinguisherResponse {
    clientExtinguishersResultMap: Record<string, string>;
    msg: string;
}

export interface ClientExtinguisher {
    idClient: number;
    idOffice: number;
    description?:string
    idExtinguisher: number;
    idExtinguisherLabel?: number;
    clientFolio: string;
    labelCode: string;
    status: number;
    manufacturingDate: Date | null; // ← cambiado
    idEmployee?: number;
    clientLocation: string;
    aditionalComment: string | null; // ← si puede ser null
    lastMaintenance: string;
    lastRecharge: string;
    phDates: string[];
}



export interface Extinguisherlabel {
    id: number;
    code: string;
}

export interface Client {
    id: number;
    comercialName: string;
}

export interface Extinguishers {
    id: number;
    description: string;
}

export interface Office {
    id: number;
    companyName: string;
}
