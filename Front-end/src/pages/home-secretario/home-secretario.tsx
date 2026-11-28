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
import SecretaryOrders from "@/src/components/secretary-orders/SecretaryOrders";
import AccountProfile from "@/src/components/account-profile/AccountProfile";

export default function HomeSecretario() {
  const [activeTab, setActiveTab] = useState<HomeExternoTab>("home");
  const { lots, setLots, dataMode } = useDashboardData();
  const pageTitle =
    activeTab === "home"
      ? dataMode === "api"
        ? "Pedidos"
        : "Painel da secretaria"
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
          <SecretaryOrders mode="orders" />
        )}
        {dataMode === "api" && activeTab === "deliveries" && (
          <SecretaryOrders mode="deliveries" />
        )}
        {dataMode === "demo" && activeTab === "home" && (
          <SecretaryDashboard lots={lots} />
        )}
        {dataMode === "demo" && activeTab === "deliveries" && (
          <SecretaryLotsTable lots={lots} setLots={setLots} />
        )}
        {dataMode === "api" && activeTab === "profile" && <AccountProfile />}
        {dataMode === "demo" && activeTab === "profile" && (
          <View style={styles.card}>
            <Text style={styles.cardText}>
              Faça login com uma conta para gerenciar seu perfil.
            </Text>
          </View>
        )}
      </ScrollView>
      <HomeExternoNavBar activeTab={activeTab} onTabChange={setActiveTab} />
    </SafeAreaView>
  );
}
