import type { DeliveryStatus } from "@/src/components/delivery-table/types";
import type { LotStatus } from "@/src/components/secretary-lots-table/types";

export type DashboardSource = "delivery" | "secretary";
export type DashboardFilter =
  | "all"
  | "responsible"
  | "today"
  | DeliveryStatus
  | LotStatus;

export type DashboardDetailRow = {
  id: string;
  destination: string;
  date: string;
  status: string;
  person?: string;
};
