import type { Delivery as ApiDelivery } from "./types";
import type {
  Delivery as DashboardDelivery,
  DeliveryStatus as DashboardDeliveryStatus,
} from "@/src/components/delivery-table/types";

const apiToDashboardStatus: Record<
  ApiDelivery["status"],
  DashboardDeliveryStatus
> = {
  ASSIGNED: "Pendente",
  OUT_FOR_DELIVERY: "Em andamento",
  DELIVERED: "Entregue",
  FAILED: "Falhou",
};

export function toApiDeliveryStatus(status: DashboardDeliveryStatus) {
  const dashboardToApiStatus: Record<
    DashboardDeliveryStatus,
    ApiDelivery["status"]
  > = {
    Pendente: "ASSIGNED",
    "Em andamento": "OUT_FOR_DELIVERY",
    Entregue: "DELIVERED",
    Falhou: "FAILED",
  };

  return dashboardToApiStatus[status];
}

function formatAssignedDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  const isSameDay = (left: Date, right: Date) =>
    left.getFullYear() === right.getFullYear() &&
    left.getMonth() === right.getMonth() &&
    left.getDate() === right.getDate();

  if (isSameDay(date, today)) return "Hoje";
  if (isSameDay(date, yesterday)) return "Ontem";

  return date.toLocaleDateString("pt-BR");
}

export function toDashboardDelivery(delivery: ApiDelivery): DashboardDelivery {
  const address = delivery.addressSnapshot;
  const destination = [
    address.street && address.number
      ? `${address.street}, ${address.number}`
      : address.street || address.number,
    address.neighborhood,
    address.city,
  ]
    .filter(Boolean)
    .join(" - ");

  return {
    id: delivery.id,
    destination: destination || "Endereço não informado",
    date: formatAssignedDate(delivery.assignedAt),
    status: apiToDashboardStatus[delivery.status],
  };
}
