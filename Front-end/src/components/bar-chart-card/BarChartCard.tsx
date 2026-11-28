import { Text, View } from "react-native";
import { styles } from "./styles";

type BarChartItem = {
  label: string;
  value: number;
  color: string;
};

type BarChartCardProps = {
  title: string;
  data: BarChartItem[];
  note?: string;
};

export default function BarChartCard({
  title,
  data,
  note,
}: BarChartCardProps) {
  const maxValue = Math.max(1, ...data.map((item) => item.value));

  return (
    <View style={styles.chartCard}>
      <Text style={styles.chartTitle}>{title}</Text>
      {data.length === 0 ? (
        <Text style={styles.chartEmpty}>Nenhum lote cadastrado.</Text>
      ) : (
        data.map((item) => (
          <View key={item.label} style={styles.chartRow}>
            <Text numberOfLines={1} style={styles.chartLabel}>
              {item.label}
            </Text>
            <View style={styles.chartTrack}>
              <View
                style={[
                  styles.chartBar,
                  {
                    width: `${(item.value / maxValue) * 100}%`,
                    backgroundColor: item.color,
                  },
                ]}
              />
            </View>
            <Text style={styles.chartValue}>{item.value}</Text>
          </View>
        ))
      )}
      {note && <Text style={styles.chartNote}>{note}</Text>}
    </View>
  );
}
