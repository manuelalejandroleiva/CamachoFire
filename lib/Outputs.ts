import { ExtintorForm } from "@/src/Interfaces/ExtinguisherInterface";
import NetInfo from "@react-native-community/netinfo";

export const convertToSpanishDate = (dateString: string) => {
  const date = new Date(dateString.replace(/\//g, '-'));
  // Format the date in Spanish
  const spanishDate = date.toLocaleDateString('es-ES', {
    weekday: 'long',   // e.g. "lunes"
    year: 'numeric',   // e.g. "2025"
    month: 'long',     // e.g. "mayo"
    day: 'numeric'     // e.g. "24"
  });
  return spanishDate;
};


export const convertToISO = (dateString: string) => {
  const date = new Date(dateString.replace(/\//g, '-'));
  const offsetDate = new Date(date.getTime() + date.getTimezoneOffset() * 60000); // Ajuste de zona horaria
  const isoString = offsetDate.toISOString().split('T')[0]; // Solo la parte de la fecha
  return isoString;
};

export const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};


export const checkInternetConnection = async (): Promise<boolean> => {
  const state = await NetInfo.fetch();
  return state.isConnected ?? false;
};

export const fieldNames: Record<keyof ExtintorForm, string> = {
  labelCode: "Código de etiqueta",
  phDates: "Fechas PH",
  lastRecharge: "Última recarga",
  lastMaintenance: "Último mantenimiento",
  aditionalComment: "Comentario adicional",
  clientLocation: "Ubicación",
  clientFolio: "Folio del cliente",
  manufacturingDate: "Fecha de fabricación",
  status: "Estado",
  idExtinguisher: "ID del extintor",
  idOffice: "ID de la oficina",
  idClient: "ID del cliente",
  extinguisher: 'Extingidor'
};

export const getMissingFields = (
  data: ExtintorForm,
  extraValidations: { field: string; label: string }[] = []
): string[] => {
  const optionalFields: (keyof ExtintorForm)[] = ["aditionalComment"]; // Campos opcionales

  const missing = Object.entries(data)
    .filter(([key, value]) =>
      !optionalFields.includes(key as keyof ExtintorForm) && (value === null || value === undefined || value === "")
    )
    .map(([key]) => fieldNames[key as keyof ExtintorForm]);

  for (const check of extraValidations) {
    if (!check.field) missing.push(check.label);
  }

  return missing;
};