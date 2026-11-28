export type LotStatus = "Pendente" | "Em andamento" | "Entregue";

export type Lot = {
  id: string;
  destination: string;
  date: string;
  person: string;
  status: LotStatus;
};

export const initialLots: Lot[] = [
  {
    id: "LOTE-001",
    destination: "Centro",
    date: "Hoje",
    person: "Ana Souza",
    status: "Pendente",
  },
  {
    id: "LOTE-002",
    destination: "Boa Viagem",
    date: "Hoje",
    person: "Bruno Lima",
    status: "Em andamento",
  },
  {
    id: "LOTE-003",
    destination: "Casa Forte",
    date: "Ontem",
    person: "Carla Santos",
    status: "Entregue",
  },
];
