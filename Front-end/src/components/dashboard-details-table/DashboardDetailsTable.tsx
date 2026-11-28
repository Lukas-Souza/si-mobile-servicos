import { ScrollView, Text, View } from "react-native";
import type { DashboardDetailRow } from "@/src/types/dashboard-details";
import { styles } from "./styles";

type DashboardDetailsTableProps = {
  rows: DashboardDetailRow[];
  showResponsible: boolean;
};

export default function DashboardDetailsTable({
  rows,
  showResponsible,
}: DashboardDetailsTableProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Registros</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator>
        <View>
          <View style={[styles.row, styles.headerRow]}>
            <Text style={[styles.cell, styles.headerCell, styles.idCell]}>
              Código
            </Text>
            <Text
              style={[styles.cell, styles.headerCell, styles.destinationCell]}
            >
              Destino
            </Text>
            <Text style={[styles.cell, styles.headerCell, styles.dateCell]}>
              Data
            </Text>
            {showResponsible && (
              <Text
                style={[styles.cell, styles.headerCell, styles.personCell]}
              >
                Responsável
              </Text>
            )}
            <Text style={[styles.cell, styles.headerCell, styles.statusCell]}>
              Status
            </Text>
          </View>
          {rows.length > 0 ? (
            rows.map((row) => (
              <View key={row.id} style={styles.row}>
                <Text style={[styles.cell, styles.idCell]}>{row.id}</Text>
                <Text
                  numberOfLines={1}
                  style={[styles.cell, styles.destinationCell]}
                >
                  {row.destination}
                </Text>
                <Text style={[styles.cell, styles.dateCell]}>{row.date}</Text>
                {showResponsible && (
                  <Text
                    numberOfLines={1}
                    style={[styles.cell, styles.personCell]}
                  >
                    {row.person}
                  </Text>
                )}
                <Text style={[styles.cell, styles.statusCell]}>
                  {row.status}
                </Text>
              </View>
            ))
          ) : (
            <Text style={styles.emptyText}>
              Nenhum registro encontrado para este indicador.
            </Text>
          )}
        </View>
      </ScrollView>
      <Text style={styles.resultCount}>{rows.length} registro(s)</Text>
    </View>
  );
}
