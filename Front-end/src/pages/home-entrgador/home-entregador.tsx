
import { colors } from "@/src/styles/theme";
import { SafeAreaView } from "react-native-safe-area-context";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { styles } from "./home-entregador.styles";
import { HomeExternoNavBar, HomeExternoTab } from "@/src/components/navbar/NavBar";
import { useState } from "react";

type DeliveryStatus = "Pendente" | "Em andamento" | "Entregue";

type Delivery = {
  id: string;
  destination: string;
  date: string;
  status: DeliveryStatus;
};

const statusOptions: DeliveryStatus[] = ["Pendente", "Em andamento", "Entregue"];

function DeliveryRow({
  delivery,
  onChangeStatus,
}: {
  delivery: Delivery;
  onChangeStatus: (id: string) => void;
}) {
  return (
    <View style={tableStyles.row}>
      <Text style={[tableStyles.cell, tableStyles.idCell]}>{delivery.id}</Text>
      <Text style={[tableStyles.cell, tableStyles.destinationCell]} numberOfLines={1}>
        {delivery.destination}
      </Text>
      <Text style={[tableStyles.cell, tableStyles.dateCell]}>{delivery.date}</Text>
      <View style={[tableStyles.cell, tableStyles.statusCell]}>
        <Text style={tableStyles.statusText}>{delivery.status}</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Alterar status da entrega ${delivery.id}`}
          onPress={() => onChangeStatus(delivery.id)}
          style={tableStyles.statusButton}
        >
          <Text style={tableStyles.statusButtonText}>Mudar</Text>
        </Pressable>
      </View>
    </View>
  );
}

function DeliveryTable() {
  const [query, setQuery] = useState("");
  const [deliveries, setDeliveries] = useState<Delivery[]>([
    { id: "ENT-001", destination: "Centro", date: "Hoje", status: "Pendente" },
    { id: "ENT-002", destination: "Boa Viagem", date: "Hoje", status: "Em andamento" },
    { id: "ENT-003", destination: "Casa Forte", date: "Ontem", status: "Entregue" },
  ]);

  const filteredDeliveries = deliveries.filter((delivery) =>
    `${delivery.id} ${delivery.destination} ${delivery.date} ${delivery.status}`
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );

  const changeStatus = (id: string) => {
    setDeliveries((current) =>
      current.map((delivery) => {
        if (delivery.id !== id) return delivery;
        const nextIndex = (statusOptions.indexOf(delivery.status) + 1) % statusOptions.length;
        return { ...delivery, status: statusOptions[nextIndex] };
      }),
    );
  };

  return (
    <>
    <View>
      <TextInput
        accessibilityLabel="Pesquisar entregas"
        placeholder="Pesquisar por código, destino ou status"
        placeholderTextColor="#777"
        value={query}
        onChangeText={setQuery}
        style={tableStyles.searchInput}
      />

      </View>
      <View>
      <ScrollView horizontal showsHorizontalScrollIndicator
       style={tableStyles.container}
      >
        <View>
          <View style={[tableStyles.row, tableStyles.headerRow]}>
            <Text style={[tableStyles.headerCell, tableStyles.idCell]}>Código</Text>
            <Text style={[tableStyles.headerCell, tableStyles.destinationCell]}>Destino</Text>
            <Text style={[tableStyles.headerCell, tableStyles.dateCell]}>Data</Text>
            <Text style={[tableStyles.headerCell, tableStyles.statusCell]}>Status / Opções</Text>
          </View>
          {filteredDeliveries.length ? (
            filteredDeliveries.map((delivery) => (
              <DeliveryRow key={delivery.id} delivery={delivery} onChangeStatus={changeStatus} />
            ))
          ) : (
            <Text style={tableStyles.emptyText}>Nenhuma entrega encontrada.</Text>
          )}
        </View>
      </ScrollView>
    </View>
    </>

  );
}

const tableStyles = StyleSheet.create({
  container: { marginTop: 12 },
  searchInput: {
    borderColor: "#d1d5db",
    borderRadius: 8,
    borderWidth: 1,

    color: "#222",
    marginBottom: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  row: {
    alignItems: "center",
    borderBottomColor: "#e5e7eb",
    borderBottomWidth: 1,
    flexDirection: "row",
    minHeight: 54,
  },
  headerRow: { backgroundColor: "#f3f4f6" },
  cell: { color: "#333", paddingHorizontal: 10, paddingVertical: 8 },
  headerCell: { color: "#222", fontSize: 12, fontWeight: "700", padding: 10 },
  idCell: { width: 90 },
  destinationCell: { width: 130 },
  dateCell: { width: 90 },
  statusCell: { alignItems: "center", flexDirection: "row", width: 170 },
  statusText: { color: "#333", flex: 1, fontSize: 12 },
  statusButton: { backgroundColor: "#2563eb", borderRadius: 6, paddingHorizontal: 9, paddingVertical: 6 },
  statusButtonText: { color: "#fff", fontSize: 12, fontWeight: "600" },
  emptyText: { color: "#666", padding: 14, textAlign: "center" },
});

export default function HomeEntregador() {
  const [activeTab, setActiveTab] = useState<HomeExternoTab>("home");
  
  return (
    <SafeAreaView style={styles.container}>

      <ScrollView contentContainerStyle={styles.content}>


         {activeTab === "home" && (
          <View>
            <View style={styles.heading}>
              <Text style={styles.title}>Dashboard</Text>
              <Text style={styles.description}>Resumo das suas entregas.</Text>
            </View>

            <View
              style={{
                flexDirection: "row",
                flexWrap: "wrap",
                gap: 12,
              }}
            >
              <View style={[styles.card, { flexGrow: 1, minWidth: 150, borderLeftWidth: 4, borderLeftColor: colors.primary }]}>
                <Text style={styles.cardTitle}>Atribuídas</Text>
                <Text style={[styles.title, { marginTop: 8 }]}>3</Text>
                <Text style={styles.cardText}>Entregas totais</Text>
              </View>

              <View style={[styles.card, { flexGrow: 1, minWidth: 150, borderLeftWidth: 4, borderLeftColor: colors.warning }]}>
                <Text style={styles.cardTitle}>Pendentes</Text>
                <Text style={[styles.title, { marginTop: 8 }]}>1</Text>
                <Text style={styles.cardText}>Aguardando início</Text>
              </View>

              <View style={[styles.card, { flexGrow: 1, minWidth: 150, borderLeftWidth: 4, borderLeftColor: colors.info }]}>
                <Text style={styles.cardTitle}>Em andamento</Text>
                <Text style={[styles.title, { marginTop: 8 }]}>1</Text>
                <Text style={styles.cardText}>Em rota de entrega</Text>
              </View>

              <View style={[styles.card, { flexGrow: 1, minWidth: 150, borderLeftWidth: 4, borderLeftColor: colors.success }]}>
                <Text style={styles.cardTitle}>Entregues</Text>
                <Text style={[styles.title, { marginTop: 8 }]}>1</Text>
                <Text style={styles.cardText}>Entregas concluídas</Text>
              </View>
            </View>

            
          </View>
        )}
        {activeTab === "deliveries" && (
          

          <View >
            
          
          
            <View style={styles.heading}>
              <Text style={styles.title}>Entrega</Text>
              <Text style={styles.description}>Anote as ações de entrega.</Text>
            </View>

<View style={styles.card}>
            <DeliveryTable />

</View>
          </View>
        )}
        {activeTab === "profile" && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Perfil</Text>
            <Text style={styles.cardText}>
              As informações do seu perfil serão exibidas aqui.
            </Text>
          </View>
        )}
      </ScrollView>
            <HomeExternoNavBar
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
    </SafeAreaView>

  );
}
;
