export type DeliveryStatus =
  "Pendente" | "Em andamento" | "Entregue" | "Falhou";

export type Delivery = {
  id: string;
  destination: string;
  date: string;
  status: DeliveryStatus;
};

export const initialDeliveries: Delivery[] = [
  { id: "ENT-001", destination: "Centro", date: "Hoje", status: "Pendente" },
  {
    id: "ENT-002",
    destination: "Boa Viagem",
    date: "Hoje",
    status: "Em andamento",
  },
  {
    id: "ENT-003",
    destination: "Casa Forte",
    date: "Ontem",
    status: "Entregue",
  },
];
