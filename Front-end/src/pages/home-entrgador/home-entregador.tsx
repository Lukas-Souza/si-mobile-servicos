import {
  HomeExternoNavBar,
  type HomeExternoTab,
} from "@/src/components/home-externo-nav-bar/HomeExternoNavBar";
import DeliveryDashboard from "@/src/components/delivery-dashboard/DeliveryDashboard";
import FixedPageHeader from "@/src/components/fixed-page-header/FixedPageHeader";
import DeliveryTable from "@/src/components/delivery-table/DeliveryTable";
import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "./home-entregador.styles";

export default function HomeEntregador() {
  const [activeTab, setActiveTab] = useState<HomeExternoTab>("home");
  const pageTitle =
    activeTab === "home"
      ? "Dashboard"
      : activeTab === "deliveries"
        ? "Entrega"
        : "Perfil";
  const pageDescription =
    activeTab === "home"
      ? "Resumo das suas entregas."
      : activeTab === "deliveries"
        ? "Anote as ações de entrega."
        : undefined;

  return (
    <SafeAreaView style={styles.container}>
      <FixedPageHeader title={pageTitle} description={pageDescription} />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
      >
        {activeTab === "home" && <DeliveryDashboard />}
        {activeTab === "deliveries" && <DeliveryTable />}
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
