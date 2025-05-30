export interface ResponseCLient {
    msg:  string;
    data: CompanyData[];
}










export interface CompanyData {
    id:                              number;
    companyName:                     string;
    comercialName:                   string;
    rfc?:                             string;
    clientLogo?:                      null | string;
    phone?:                           string;
    email?:                           string;
                    
    country?:                         null | string;
    state?:                           State | null;
    city?:                            null | string;
    smallTown?:                       null | string;
    zip?:                             null | string;
    neighborhood?:                    null | string;
    street?:                          null | string;
    extNumber?:                       null | string;
    intNumber?:                       null | string;
    activity?:                        string;
    contactName:                     null | string;
    officeNumber?:                    number | null;
    status?:                          boolean | null;
    createdAt?:                       string;
    updatedAt?:                       string;
    clientCategory_idclientCategory?: number;
    companySize_idcompanySize?:       number;
    accountExecutive_users?:          number | null;
    user?:                            User | null;
    clientcategory?:                  Clientcategory;
    companysize?:                     Clientcategory;
    clientContacts?:                  ClientContact[];
    clientDocuments?:                 ClientDocument[];
    clientPayment?:                   ClientPayment;
    offices?:                         Office[] ;
    client_id?:                        number | null




}



export interface ClientContact {
    id:                number;
    name:              string;
    contactType:       string;
    email:             string;
    phone:             string;
    cellphone:         string;
    ext:               string;
    comments:          string;
    clients_idclients: number;
    createdAt:         Date;
    updatedAt:         Date;
    deletedAt:         null;
}

export interface AccountExecutive {
    id:                    number;
    name:                  AccountExecutiveName;
    lastNames:             LastNames;
    email:                 Email;
    userName:              UserName;
    userLogo:              null | string;
    country:               Country | null;
    state:                 State | null;
    city:                  City | null;
    zip:                   string;
    neighborhood:          Neighborhood;
    street:                string;
    extNumber:             string;
    intNumber:             string;
    phone:                 Phone;
    cellphone:             Cellphone;
    status:                boolean;
    position:              Position;
    createdAt:             Date;
    updatedAt:             Date;
    warehouse_idwarehouse: number | null;
    roles_idroles:         number;
    clients_idclient:      null;
    offices_idoffice:      null;
    role:                  CompanySize;
    linesHasUsers:         LinesHasUser[];
}



export interface CompanySize {
    id:          number;
    description: CompanySizeDescription;
    createdAt:   Date;
    updatedAt:   Date;
    deletedAt:   null;
    status?:     boolean;
}


export enum CompanySizeDescription {
    Administrador = "ADMINISTRADOR",
    EjecutivoDeCuenta = "EJECUTIVO DE CUENTA",
    Grande = "GRANDE",
    Mediana = "MEDIANA",
    Pequeña = "PEQUEÑA",
}



export enum AccountExecutiveName {
    Almendra = "Almendra",
    Andrea = "Andrea",
    Carlos = "Carlos",
    Elena = "Elena",
    Emmanuel = "Emmanuel ",
    FernandoElias = "Fernando Elias",
    GloriaLiliana = "Gloria Liliana",
    Humberto = "Humberto",
    JuanCarlos = "Juan Carlos",
    Luis = "Luis",
    MiriamElena = "Miriam Elena",
    Paloma = "Paloma",
    ReneAlonso = "Rene Alonso",
    SH07FranciscoAdmin = "SH07 Francisco admin",
    VictorManuel = "Victor Manuel",
}
export interface ClientDocument {
    id:                number;
    name:              null | string;
    description:       null | string;
    document:          null | string;
    clients_idclients: number;
    createdAt:         Date;
    updatedAt:         Date;
}

export interface ClientPayment {
    id:                               number | null;
    companyName?:                     string;
    comercialName?:                   string;
    rfc?:                             string;
    clientLogo?:                      string;
    phone?:                           string;
    email?:                           string;
    country?:                         string;
    state?:                           string;
    city?:                            string;
    zip?:                             string;
    neighborhood?:                    string;
    street?:                          string;
    extNumber?:                       string;
    intNumber?:                       string;
    activity?:                        string;
    status?:                          boolean;
    createdAt:                        string;
    updatedAt:                        string;
    clientCategory_idclientCategory?: null;
    companySize_idcompanySize?:       null;
    accountExecutive_users?:          null;
    originAccount?:                   null | string;
    paymentConditions?:               null | string;
    paymentDocument?:                 null | string;
    addendum?:                        boolean | null;
    addendumUrl?:                     null | string;
    addendumPassword?:                null | string;
    addendumUser?:                    null | string;
    clients_idclients?:               number;
    paymenttypes_idpaymenttypes?:     number;
    paymentmethods_idpaymentmethods?: number | null;
    banks_idbanks?:                   number | null;
    cfdis_idcfdis?:                   number | null;
    purchaseOrder?:                   boolean | null;
    paymentType?:                     PaymentType;
    paymentMethod?:                   PaymentType | null;
    bank?:                            PaymentType | null;
    cfdi?:                            Clientcategory | null;
}

export interface PaymentType {
    id:           number;
    name?:        PaymentTypeName;
    createdAt:    Date | null;
    updatedAt:    Date | null;
    description?: PaymentTypeDescription;
}

export enum PaymentTypeDescription {
    Administrador = "ADMINISTRADOR",
    EjecutivoDeCuenta = "EJECUTIVO DE CUENTA",
}

export enum PaymentTypeName {
    Afirme = "AFIRME",
    Bajio = "BAJIO",
    Banamex = "BANAMEX",
    BanorteIxe = "BANORTE/IXE",
    Banregio = "BANREGIO",
    BbvaBancomer = "BBVA BANCOMER",
    Hsbc = "HSBC",
    Inbursa = "INBURSA",
    PPDPagoEnParcialidadesODiferido = "PPD-Pago en parcialidades o diferido",
    PUEPagoEnUnaSolaExhibición = "PUE-Pago en una sola exhibición",
    Santander = "SANTANDER",
    ScotiabankInverlat = "SCOTIABANK INVERLAT",
    The01Efectivo = "01-Efectivo",
    The02ChequeNominativo = "02-Cheque nominativo",
    The03TransferenciaElectrónicaDeFondos = "03-Transferencia electrónica de fondos",
    The04TarjetaDeCrédito = "04-Tarjeta de crédito",
    The28TarjetaDeDébito = "28-Tarjeta de débito",
    The99PorDefinir = "99-Por definir",
}

export interface Clientcategory {
    id:          number;
    code?:       Code;
    description: ClientcategoryDescription;
    status:      boolean;
    createdAt:   Date | null;
    updatedAt:   Date | null;
    name?:       ClientcategoryName;
}

export enum Code {
    G01 = "G01",
    G02 = "G02",
    P01 = "P01",
}

export enum ClientcategoryDescription {
    CadenasDeHotelesYRestaurantes = "Cadenas de hoteles y restaurantes",
    CentrosYCadenasComerciales = "Centros y cadenas Comerciales",
    Competidores = "Competidores",
    EscuelasInstitutosAcademias = "Escuelas, Institutos, Academias",
    G01AdquisiciónDeMercancías = "G01-Adquisición de mercancías",
    G03GastosEnGeneral = "G03-Gastos en general",
    Grande = "GRANDE",
    HospitalesClinicasYConsultorios = "Hospitales, Clinicas y Consultorios ",
    IndustriaMinera = "Industria Minera",
    InstituciónGubernamental = "Institución Gubernamental ",
    Maquiladoras = "Maquiladoras",
    Mediana = "MEDIANA",
    Osc = "OSC",
    P01PorDefinir = "P01-Por definir",
    Pequeña = "PEQUEÑA",
    Ventas = "Ventas",
}

export enum ClientcategoryName {
    Comercio = "Comercio",
    Competidores = "Competidores",
    Educacion = "Educacion",
    Gobierno = "Gobierno",
    HotelesYRestaurantes = "Hoteles y Restaurantes",
    Industria = "Industria",
    Minero = "Minero",
    Osc = "OSC",
    Salud = "Salud",
    Supermercados = "Supermercados",
}

export interface Office {
    id:          number;
    companyName: null | string;
    parentOffice: null | boolean
}

export enum State {
    Aguascalientes = "Aguascalientes",
    BajaCalifornia = "Baja California",
    BajaCaliforniaSur = "Baja California Sur",
    Chihuahua = "Chihuahua",
    CiudadDeMéxico = "Ciudad de México",
    Coahuila = "Coahuila",
    Colima = "Colima",
    Durango = "Durango",
    Empty = "",
    EstadoDeMéxico = "Estado de México",
    Guanajuato = "Guanajuato",
    Guerrero = "Guerrero",
    Hidalgo = "Hidalgo",
    Jalisco = "Jalisco",
    Michoacán = "Michoacán",
    Morelos = "Morelos",
    NuevoLeón = "Nuevo León",
    Puebla = "Puebla",
    Querétaro = "Querétaro",
    QuintanaRoo = "Quintana Roo",
    SANLuisPotosí = "San Luis Potosí",
    Sinaloa = "Sinaloa",
    Sonora = "Sonora",
    Tamaulipas = "Tamaulipas",
    Veracruz = "Veracruz",
    Yucatán = "Yucatán",
    Zacatecas = "Zacatecas",
}

export interface User {
    id:                    number;
    name:                  UserName;
    lastNames:             LastNames;
    email:                 Email;
    userName:              UserNameEnum;
    userLogo:              null | string;
    country:               Country | null;
    state:                 State | null;
    city:                  City | null;
    zip:                   string;
    neighborhood:          Neighborhood;
    street:                string;
    extNumber:             string;
    intNumber:             string;
    phone:                 Phone;
    cellphone:             Cellphone;
    status:                boolean;
    position:              Position;
    createdAt:             Date;
    updatedAt:             Date;
    warehouse_idwarehouse: number | null;
    roles_idroles:         number;
    clients_idclient:      null;
    offices_idoffice:      null;
    role:                  PaymentType;
    linesHasUsers:         LinesHasUser[];
}

export enum Cellphone {
    Empty = "",
    The3339028164 = "3339028164",
    The6141565793 = "6141565793",
    The6141848377 = "6141848377",
    The6144141844 = "614-414-18-44",
}

export enum City {
    Chihuahua = "Chihuahua",
    Zapopan = "Zapopan",
}

export enum Country {
    México = "México",
}

export enum Email {
    AcamachoGrupocamachoCOMMX = "acamacho@grupocamacho.com.mx",
    CcamachoGrupocamachoCOMMX = "ccamacho@grupocamacho.com.mx",
    EcamachoGrupocamachoCOMMX = "ecamacho@grupocamacho.com.mx",
    Ejecutivo1GrupocamachoCOMMX = "ejecutivo1@grupocamacho.com.mx",
    Ejecutivo2GrupocamachoCOMMX = "ejecutivo2@grupocamacho.com.mx",
    Ejecutivo3GrupocamachoCOMMX = "ejecutivo3@grupocamacho.com.mx",
    Ejecutivo6GrupocamachoCOMMX = "ejecutivo6@grupocamacho.com.mx",
    Ejecutivo7GrupocamachoCOMMX = "ejecutivo7@grupocamacho.com.mx",
    LayalaGrupocamachoCOMMX = "layala@grupocamacho.com.mx",
    MostradorchGrupocamachoCOMMX = "mostradorch@grupocamacho.com.mx",
    MostradorcuuGrupocamachoCOMMX = "Mostradorcuu@grupocamacho.com.mx",
    PcamachoGrupocamachoCOMMX = "pcamacho@grupocamacho.com.mx",
    Proyectos6GrupocamachoCOMMX = "proyectos6@grupocamacho.com.mx",
    SistemasGrupocamachoCOMMX = "sistemas@grupocamacho.com.mx",
    VcamachoGrupocamachoCOMMX = "vcamacho@grupocamacho.com.mx",
}

export enum LastNames {
    AvilaTorres = "Avila Torres",
    AyalaCamacho = "Ayala Camacho",
    Barragan = "Barragan",
    Camacho = "Camacho",
    Delgado = "Delgado",
    Empty = " ",
    MartinezPayan = "Martinez Payan",
    NolascoHernandez = "Nolasco Hernandez",
    Soria = "Soria",
}

export interface LinesHasUser {
    id:            number;
    lines_idline:  number;
    users_idusers: number;
    createdAt:     Date;
    updatedAt:     Date;
}

export enum UserName {
    Almendra = "Almendra",
    Andrea = "Andrea",
    Carlos = "Carlos",
    Elena = "Elena",
    Emmanuel = "Emmanuel ",
    FernandoElias = "Fernando Elias",
    GloriaLiliana = "Gloria Liliana",
    Humberto = "Humberto",
    JuanCarlos = "Juan Carlos",
    Luis = "Luis",
    MiriamElena = "Miriam Elena",
    Paloma = "Paloma",
    ReneAlonso = "Rene Alonso",
    SH07FranciscoAdmin = "SH07 Francisco admin",
    VictorManuel = "Victor Manuel",
}

export enum Neighborhood {
    Empty = "",
    NeighborhoodObrera = "Obrera",
    Obrera = "obrera",
    QuintasCarolinas = "Quintas Carolinas",
    RinconadaLasPalmas = "Rinconada las palmas",
}

export enum Phone {
    Empty = "",
    The6141037054 = "614-103-70-54",
    The6141848377 = "6141848377",
    The6142750013 = "6142750013",
    The6144141844 = "6144141844",
    The6145360606 = "6145360606",
    The6414141844 = "6414141844",
}

export enum Position {
    EjecutivoDeCuenta = "Ejecutivo de cuenta",
    EjecutivoDeCuenta02 = "Ejecutivo de cuenta 02",
    EjecutivoDeCuenta06 = "Ejecutivo de cuenta 06",
    EjecutivoDeCuenta07 = "ejecutivo de cuenta 07",
    EjecutivoDeCuenta5 = "Ejecutivo de cuenta 5",
    EjecutivoDeCuentaMinas = "Ejecutivo de cuenta Minas",
    EjecutivoDeCuentaMostrador = "Ejecutivo de cuenta Mostrador",
    EjecutivoDeCuentaVentasMostrador = "Ejecutivo de cuenta Ventas Mostrador",
    GerenteSCICamiones = "Gerente SCI Camiones",
    TecnologiasDeLaInformacionYComunicacion = "Tecnologias de la Informacion y Comunicacion",
    Ventas = "Ventas",
    VentasMostradorChihuahua = "Ventas mostrador Chihuahua",
}

export enum UserNameEnum {
    Administrador = "administrador",
    Almendracamacho = "almendracamacho",
    Andreasoria = "andreasoria",
    Carloscamacho = "carloscamacho",
    Ejecutivo06 = "ejecutivo06",
    Ejecutivo07 = "ejecutivo07",
    Ejecutivocuenta02 = "ejecutivocuenta02",
    Elenacamacho = "elenacamacho",
    Emmanueldelgado = "emmanueldelgado",
    Juanccamacho = "juanccamacho",
    Lilianaayala = "lilianaayala",
    Luisbarragan = "luisbarragan",
    Mostradorcuu = "Mostradorcuu",
    Palomacamacho = "palomacamacho",
    Victorcamacho = "victorcamacho",
}




export interface ExtinguisherSucursal {
    comercialName: string;
    companyName:   string;
    id:            number;
}