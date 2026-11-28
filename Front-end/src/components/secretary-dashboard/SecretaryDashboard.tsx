import { useRouter } from "expo-router";
import { colors } from "@/src/styles/theme";
import { Text, View } from "react-native";
import BarChartCard from "../bar-chart-card/BarChartCard";
import DashboardMetricCard from "../dashboard-metric-card/DashboardMetricCard";
import type { Lot, LotStatus } from "../secretary-lots-table/types";
import type { DashboardFilter } from "@/src/types/dashboard-details";
import { getDaysFromToday } from "@/src/utils/date";
import { styles } from "./styles";

const lotStatuses: LotStatus[] = ["Pendente", "Em andamento", "Entregue"];

const statusColors: Record<LotStatus, string> = {
  Pendente: colors.warning,
  "Em andamento": colors.info,
  Entregue: colors.success,
};

export default function SecretaryDashboard({ lots }: { lots: Lot[] }) {
  const router = useRouter();
  const totalLots = lots.length;
  const pendingLots = lots.filter((lot) => lot.status === "Pendente").length;
  const inProgressLots = lots.filter(
    (lot) => lot.status === "Em andamento",
  ).length;
  const deliveredLots = lots.filter((lot) => lot.status === "Entregue").length;
  const responsiblePeople = new Set(
    lots.map((lot) => lot.person.trim().toLocaleLowerCase()),
  ).size;
  const lotsCreatedToday = lots.filter(
    (lot) => getDaysFromToday(lot.date) === 0,
  ).length;
  const statusChartData = lotStatuses.map((status) => ({
    label: status,
    value: lots.filter((lot) => lot.status === status).length,
    color: statusColors[status],
  }));
  const lotDateDistances = lots
    .map((lot) => getDaysFromToday(lot.date))
    .filter((days): days is number => days !== null);
  const unclassifiedDates = lots.length - lotDateDistances.length;
  const dateChartData = [
    {
      label: "1 semana",
      value: lotDateDistances.filter((days) => days <= 7).length,
      color: colors.primary,
    },
    {
      label: "1 mês",
      value: lotDateDistances.filter((days) => days >= 8 && days <= 59).length,
      color: colors.info,
    },
    {
      label: "60+",
      value: lotDateDistances.filter((days) => days >= 60).length,
      color: colors.accent,
    },
  ];
  const metrics: Array<{
    label: string;
    value: number;
    caption: string;
    color: string;
    filter: DashboardFilter;
  }> = [
    {
      label: "Total de lotes",
      value: totalLots,
      caption: "Lotes cadastrados",
      color: colors.primary,
      filter: "all",
    },
    {
      label: "Pendentes",
      value: pendingLots,
      caption: "Aguardando início",
      color: colors.warning,
      filter: "Pendente",
    },
    {
      label: "Em andamento",
      value: inProgressLots,
      caption: "Em rota de entrega",
      color: colors.info,
      filter: "Em andamento",
    },
    {
      label: "Entregues",
      value: deliveredLots,
      caption: "Lotes concluídos",
      color: colors.success,
      filter: "Entregue",
    },
    {
      label: "Responsáveis",
      value: responsiblePeople,
      caption: "Pessoas vinculadas",
      color: colors.accent,
      filter: "responsible",
    },
    {
      label: "Criados hoje",
      value: lotsCreatedToday,
      caption: "Novos lotes no dia",
      color: colors.info,
      filter: "today",
    },
  ];

  return (
    <View>
      <Text style={styles.dashboardHeading}>Resumo operacional</Text>
      <View style={styles.metricGrid}>
        {metrics.map((metric) => (
          <DashboardMetricCard
            key={metric.label}
            label={metric.label}
            value={metric.value}
            caption={metric.caption}
            color={metric.color}
            onPress={() =>
              router.push({
                pathname: "/dashboard-details",
                params: {
                  source: "secretary",
                  filter: metric.filter,
                },
              })
            }
          />
        ))}
      </View>

      <Text style={styles.dashboardHeading}>Gráficos</Text>
      <BarChartCard title="Lotes por status" data={statusChartData} />
      <BarChartCard
        title="Lotes por data"
        data={dateChartData}
        note={
          unclassifiedDates > 0
            ? `${unclassifiedDates} lote(s) sem data válida. Use Hoje, Ontem ou DD/MM/AAAA.`
            : undefined
        }
      />
    </View>
  );
}
