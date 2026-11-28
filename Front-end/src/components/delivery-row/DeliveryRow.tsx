import { Pressable, Text } from "react-native";
import { styles } from "./styles";

type DeliveryRowProps = {
  delivery: {
    id: string;
    destination: string;
    date: string;
    status: string;
  };
  selected: boolean;
  onSelect: (id: string) => void;
};

export default function DeliveryRow({
  delivery,
  selected,
  onSelect,
}: DeliveryRowProps) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityLabel={`Selecionar entrega ${delivery.id}`}
      accessibilityState={{ checked: selected }}
      onPress={() => onSelect(delivery.id)}
      style={[styles.row, selected && styles.selectedRow]}
    >
      <Text style={[styles.cell, styles.idCell]}>{delivery.id}</Text>
      <Text numberOfLines={1} style={[styles.cell, styles.destinationCell]}>
        {delivery.destination}
      </Text>
      <Text style={[styles.cell, styles.dateCell]}>{delivery.date}</Text>
      <Text style={[styles.cell, styles.statusCell, styles.statusText]}>
        {delivery.status}
      </Text>
    </Pressable>
  );
}
