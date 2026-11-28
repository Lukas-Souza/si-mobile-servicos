import {
  HomeExternoNavBar,
  type HomeExternoTab,
} from "@/src/components/home-externo-nav-bar/HomeExternoNavBar";
import FixedPageHeader from "@/src/components/fixed-page-header/FixedPageHeader";
import SecretaryDashboard from "@/src/components/secretary-dashboard/SecretaryDashboard";
import SecretaryLotsTable from "@/src/components/secretary-lots-table/SecretaryLotsTable";
import { useDashboardData } from "@/src/contexts/dashboard-data-context";
import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "./home-secretario.styles";

export default function HomeSecretario() {
  const [activeTab, setActiveTab] = useState<HomeExternoTab>("home");
  const { lots, setLots, dataMode } = useDashboardData();
  const pageTitle =
    activeTab === "home"
      ? "Painel da secretaria"
      : activeTab === "deliveries"
        ? "Entregas"
        : "Perfil";

  return (
    <SafeAreaView style={styles.container}>
      <FixedPageHeader title={pageTitle} />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
      >
        {dataMode === "api" && activeTab === "home" && (
          <View style={styles.card}>
            <Text style={styles.cardText}>
              A API trabalha com entregas vinculadas a pedidos. O fluxo de lotes
              desta tela continua disponível apenas no modo de demonstração.
            </Text>
          </View>
        )}
        {activeTab === "home" && <SecretaryDashboard lots={lots} />}
        {activeTab === "deliveries" && (
          <SecretaryLotsTable
            lots={lots}
            setLots={setLots}
            readOnly={dataMode === "api"}
          />
        )}
        {activeTab === "profile" && (
          <View style={styles.card}>
            <Text style={styles.cardText}>
              As informações do seu perfil serão exibidas aqui.
            </Text>
          </View>
        )}
      </ScrollView>
      <HomeExternoNavBar activeTab={activeTab} onTabChange={setActiveTab} />
    </SafeAreaView>
  );
}
