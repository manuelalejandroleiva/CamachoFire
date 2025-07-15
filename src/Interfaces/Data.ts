export interface Report {
    msg:   string;
    data:  Data;
    error: null;
}

export interface Data {
    extinguisherRoutes:                 ExtinguisherRoute[];
    extinguisherServiceOrders:          ExtinguisherServiceOrder[];
    clients:                            Client[];
    offices:                            Office[];
    clientExtinguishers:                ClientExtinguisher[];
    serviceOrderExtinguisherGroups:     any[];
    serviceOrderExtinguishers:          ServiceOrderExtinguisher[];
    extinguisherServiceOrderSignatures: any[];
    extinguishers:                      ExtinguisherElement[];
    extinguisherServices:               ExtinguisherService[];
    extinguisherParts:                  ExtinguisherPart[];
}

export interface ClientExtinguisher {
    id:                  number;
    idClient:            number;
    idOffice:            number;
    idExtinguisher:      number;
    idExtinguisherLabel: number;
    manufacturingDate:   Date;
    canBeLended:         null;
    idEmployee:          null;
    clientFolio:         null;
    clientLocation:      null | string;
    aditionalComment:    null;
    lastMaintenance:     Date;
    lastRecharge:        Date;
    phDates:             Date;
    lastLendDate:        null;
    lendStatus:          null;
    lastServiceDate:     Date;
    lastService:         null;
    serviceStatus:       null;
    lastPhDate:          null;
    phStatus:            null;
    status:              number;
    extinguisher:        ClientExtinguisherExtinguisher;
    extinguisherLabel:   ExtinguisherLabel;
}

export interface ClientExtinguisherExtinguisher {
    id:           number;
    idAgents:     number;
    idBrands:     number;
    capacity:     number;
    capacityUnit: CapacityUnit;
    description:  string;
    agent:        Workshop;
    brand:        Workshop;
}

export interface Workshop {
    id:   number;
    name: string;
}

export enum CapacityUnit {
    Kilogramos = "KILOGRAMOS",
    Libras = "LIBRAS",
    Litros = "LITROS",
    Psi = "PSI",
}

export interface ExtinguisherLabel {
    id:         number;
    code:       string;
    printedAt:  Date;
    assignedAt: null;
}

export interface Client {
    id:            number;
    companyName:   string;
    comercialName: string;
    rfc:           string;
    state:         string;
    city:          string;
    smallTown:     null;
    zip:           string;
    neighborhood:  string;
    street:        string;
    extNumber:     string;
}

export interface ExtinguisherPart {
    id:                 number;
    idExtinguishers:    number;
    idProductsServices: number;
    createdAt:          Date;
    updatedAt:          Date;
    deletedAt:          null;
    productService:     ProductService | null;
}

export interface ProductService {
    id:                                number;
    consecutive:                       number | null;
    code:                              string;
    shortDescription:                  string;
    longDescription:                   string;
    barCode:                           null | string;
    image1:                            null;
    image2:                            null;
    image3:                            null;
    dataSheet:                         null;
    satCode:                           null | string;
    inventory:                         boolean;
    status:                            boolean;
    lastCost:                          null | string;
    listPrice:                         null | string;
    line_idline:                       number | null;
    subline_idsubline:                 number | null;
    currencytype_idcurrencytype:       number | null;
    unitmeasurement_idunitmeasurement: number;
    fixedAsset:                        boolean | null;
    createdAt:                         Date | null;
    updatedAt:                         Date | null;
    deletedAt:                         null;
}

export interface ExtinguisherRoute {
    id:                           number;
    code:                         string;
    type:                         string;
    workshopId:                   number;
    supervisorUserId:             number;
    auxiliarTechnicianEmployeeId: number;
    openedAt:                     Date;
    inRouteAt:                    null;
    concludedAt:                  null;
    cancelledAt:                  null;
    programmedForDate:            null;
    comments:                     null;
    createdAt:                    Date;
    updatedAt:                    Date;
    deletedAt:                    null;
    workshop:                     Workshop;
    extinguisherPlanningDetails:  any[];
    auxiliarTechnicianEmployee:   AuxiliarTechnicianEmployee;
}

export interface AuxiliarTechnicianEmployee {
    id:       number;
    name:     string;
    lastname: string;
    position: string;
}

export interface ExtinguisherServiceOrder {
    id:                           number;
    clientId:                     number;
    officeId:                     number;
    extinguisherPlanningDetailId: number;
    extinguisherRouteId:          number;
    technicianBonus:              null;
    numberOfExtinguishers:        number;
    openedAt:                     Date;
    collectedAt:                  null;
    enteredWorkshopAt:            null;
    workshopServiceStartedAt:     null;
    workshopServiceConcludedAt:   null;
    workshopServiceCompletedAt:   null;
    deliveryProgrammedAt:         null;
    leftWorkshopAt:               null;
    deliveredAt:                  null;
    paymentStartedAt:             null;
    paymentCompletedAt:           null;
    technicianPaymentAt:          null;
    concludedAt:                  null;
    type:                         string;
    serviceType:                  null;
    code:                         string;
    inspectionCode:               null;
    startedInspectionAt:          null;
    concludedInspectionAt:        null;
    inspectedAt:                  null;
    comments:                     null;
    reviewedByQualityAt:          null;
    reviewedByUserId:             null;
    releasedByQualityAt:          null;
    qualityReviewStatus:          null;
    numberOfWorkshopGroups:       null;
    client:                       Client;
    office:                       Office;
    extinguisherPlanningDetail:   ExtinguisherPlanningDetail;
    workshop:                     Workshop;
    paymentInformation:           null;
}

export interface ExtinguisherPlanningDetail {
    id:                        number;
    code:                      string;
    clientId:                  number;
    officeId:                  number;
    openedAt:                  Date;
    startedAt:                 null;
    confirmedAt:               Date;
    authorizedAt:              Date;
    programmedAt:              Date;
    visitedAt:                 null;
    completedAt:               null;
    closedAt:                  null;
    cancelledAt:               null;
    reprogrammedAt:            null;
    numberOfExtinguishers:     number;
    type:                      string;
    contactType:               string;
    quotationId:               number;
    hasContract:               null;
    commitmentDateType:        string;
    commitmentDateStart:       Date;
    commitmentDateEnd:         null;
    cancelationReason:         null;
    tentativePlanningReason:   string;
    requiresLendExtinguishers: boolean;
    equipmentToInstallType:    null;
    paymentInformationId:      number;
    programmedDate:            Date;
    requirementCode:           null;
}

export interface Office {
    id:           number;
    companyName:  string;
    state:        string;
    city:         string;
    zip:          string;
    neighborhood: string;
    street:       string;
    extNumber:    string;
    phone:        string;
    email:        string;
    parentOffice: boolean;
    clients_idclient:number;
    lat:          string;
    lon:          string;
    epp:          null;
    requirements: null;
    comments:     null;
    eppDocument:  string;
}

export interface ExtinguisherService {
    id:                 number;
    idExtinguishers:    number;
    idServicesTypes:    number;
    idProductsServices: number;
    createdAt:          Date;
    updatedAt:          Date;
    deletedAt:          null;
    serviceType:        ServiceType;
    productService:     ProductService;
}

export interface ServiceType {
    id:          number;
    name:        string;
    description: string;
    active:      boolean;
    idLine:      number;
    idSubline:   number;
}

export interface ExtinguisherElement {
    id:           number;
    idAgents:     number;
    idBrands:     number;
    capacity:     number;
    capacityUnit: CapacityUnit;
    description:  string;
    status:       number;
    createdAt:    Date;
    updatedAt:    Date;
    deletedAt:    null;
    agent:        Agent;
    brand:        Agent;
}

export interface Agent {
    id:        number;
    name:      string;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: null;
}

export interface ServiceOrderExtinguisher {
    id:                         number;
    extinguisherServiceOrderId: number;
    clientExtinguisherId:       number;
    createdAt:                  Date;
    updatedAt:                  Date;
    clientExtinguisher:         null;
    installedParts:             any[];
    performedServices:          any[];
    evidences:                  any[];
    inspectionDetails:          any[];
}