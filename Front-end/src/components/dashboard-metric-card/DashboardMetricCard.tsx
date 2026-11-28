import { Pressable, Text } from "react-native";
import { styles } from "./styles";

type DashboardMetricCardProps = {
  label: string;
  value: number;
  caption: string;
  color: string;
  onPress: () => void;
};

export default function DashboardMetricCard({
  label,
  value,
  caption,
  color,
  onPress,
}: DashboardMetricCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${label}: ${value}. Abrir detalhes.`}
      accessibilityHint="Abre uma tabela filtrada por este indicador."
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { borderLeftColor: color },
        pressed && styles.cardPressed,
      ]}
    >
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.caption}>{caption}</Text>
    </Pressable>
  );
}
