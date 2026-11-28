import { useRouter } from "expo-router";
import { colors } from "@/src/styles/theme";
import DashboardMetricCard from "../dashboard-metric-card/DashboardMetricCard";
import { useDashboardData } from "@/src/contexts/dashboard-data-context";
import type { DashboardFilter } from "@/src/types/dashboard-details";
import { View } from "react-native";
import { styles } from "./styles";

export default function DeliveryDashboard() {
  const router = useRouter();
  const { deliveries } = useDashboardData();
  const metrics: Array<{
    label: string;
    value: number;
    caption: string;
    color: string;
    filter: DashboardFilter;
  }> = [
    {
      label: "Atribuídas",
      value: deliveries.length,
      caption: "Entregas totais",
      color: colors.primary,
      filter: "all",
    },
    {
      label: "Pendentes",
      value: deliveries.filter((delivery) => delivery.status === "Pendente")
        .length,
      caption: "Aguardando início",
      color: colors.warning,
      filter: "Pendente",
    },
    {
      label: "Em andamento",
      value: deliveries.filter((delivery) => delivery.status === "Em andamento")
        .length,
      caption: "Em rota de entrega",
      color: colors.info,
      filter: "Em andamento",
    },
    {
      label: "Entregues",
      value: deliveries.filter((delivery) => delivery.status === "Entregue")
        .length,
      caption: "Entregas concluídas",
      color: colors.success,
      filter: "Entregue",
    },
  ];

  return (
    <View style={styles.grid}>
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
              params: { source: "delivery", filter: metric.filter },
            })
          }
        />
      ))}
    </View>
  );
}
