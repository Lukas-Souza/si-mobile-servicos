import { router, useLocalSearchParams } from "expo-router";
import { useMemo } from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import FixedPageHeader from "../fixed-page-header/FixedPageHeader";
import DashboardDetailsTable from "../dashboard-details-table/DashboardDetailsTable";
import { useDashboardData } from "@/src/contexts/dashboard-data-context";
import type {
  DashboardDetailRow,
  DashboardFilter,
  DashboardSource,
} from "@/src/types/dashboard-details";
import { getDaysFromToday } from "@/src/utils/date";
import { styles } from "./styles";

function isDashboardFilter(value: unknown): value is DashboardFilter {
  if (typeof value !== "string") return false;
  return (
    value === "all" ||
    value === "responsible" ||
    value === "today" ||
    value === "Pendente" ||
    value === "Em andamento" ||
    value === "Entregue"
  );
}

function getTitle(source: DashboardSource, filter: DashboardFilter) {
  if (filter === "all") {
    return source === "secretary" ? "Todos os lotes" : "Entregas atribuídas";
  }
  if (filter === "responsible") return "Lotes com responsável";
  if (filter === "today") return "Lotes de hoje";
  if (source === "delivery") return filter;
  if (filter === "Pendente") return "Lotes pendentes";
  if (filter === "Em andamento") return "Lotes em andamento";
  return "Lotes entregues";
}

export default function DashboardDetailsScreen() {
  const { source: sourceParam, filter: filterParam } = useLocalSearchParams<{
    source?: string | string[];
    filter?: string | string[];
  }>();
  const sourceValue = Array.isArray(sourceParam)
    ? sourceParam[0]
    : sourceParam;
  const filterValue = Array.isArray(filterParam)
    ? filterParam[0]
    : filterParam;
  const source: DashboardSource | null =
    sourceValue === "delivery" || sourceValue === "secretary"
      ? sourceValue
      : null;
  const filter = isDashboardFilter(filterValue) ? filterValue : null;
  const { deliveries, lots } = useDashboardData();
  const isValidRequest =
    source !== null &&
    filter !== null &&
    (source === "secretary" ||
      (filter !== "responsible" && filter !== "today"));
  const rows = useMemo<DashboardDetailRow[]>(() => {
    if (!isValidRequest || source === null || filter === null) return [];

    if (source === "delivery") {
      return deliveries
        .filter(
          (delivery) =>
            filter === "all" || delivery.status === filter,
        )
        .map((delivery) => ({
          id: delivery.id,
          destination: delivery.destination,
          date: delivery.date,
          status: delivery.status,
        }));
    }

    return lots
      .filter((lot) => {
        if (filter === "all") return true;
        if (filter === "responsible") return lot.person.trim().length > 0;
        if (filter === "today") return getDaysFromToday(lot.date) === 0;
        return lot.status === filter;
      })
      .map((lot) => ({
        id: lot.id,
        destination: lot.destination,
        date: lot.date,
        status: lot.status,
        person: lot.person,
      }));
  }, [deliveries, filter, isValidRequest, lots, source]);

  const title =
    source !== null && filter !== null && isValidRequest
      ? getTitle(source, filter)
      : "Detalhes indisponíveis";

  return (
    <SafeAreaView style={styles.container}>
      <FixedPageHeader title={title} onBack={() => router.back()} />
      {isValidRequest && source && filter ? (
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.content}
        >
          <DashboardDetailsTable
            rows={rows}
            showResponsible={source === "secretary"}
          />
        </ScrollView>
      ) : (
        <View style={styles.invalidState}>
          <Text style={styles.invalidMessage}>
            Não foi possível identificar os dados deste indicador.
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}
