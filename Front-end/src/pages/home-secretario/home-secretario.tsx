import { HomeExternoNavBar, HomeExternoTab } from "@/src/components/navbar/NavBar";
import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "./home-secretario.styles";

export default function HomeSecretario() {
const [activeTab, setActiveTab] = useState<HomeExternoTab>("home");
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.heading}>
          <Text style={styles.title}>Painel da secretaria</Text>
          <Text style={styles.description}>
            Acesse e acompanhe as atividades da secretaria escolar.
          </Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Visão geral</Text>
          <Text style={styles.cardText}>
            Os dados e recursos da secretaria serão exibidos nesta área.
          </Text>
        </View>



         {activeTab === "home" && (
          <Text style={styles.title}>Visualizar entrega:</Text>
        )}
        {activeTab === "deliveries" && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Entregas</Text>
            <Text style={styles.cardText}>
              As informações das suas entregas serão exibidas aqui.
            </Text>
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
