import { useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import FixedPageHeader from "@/src/components/fixed-page-header/FixedPageHeader";
import { useDashboardData } from "@/src/contexts/dashboard-data-context";
import type { Lot } from "@/src/components/secretary-lots-table/types";
import { colors } from "@/src/styles/theme";
import { styles } from "./home-externo.styles";

export default function HomeExterno() {
  const { lots, dataMode } = useDashboardData();
  const [lotCode, setLotCode] = useState("");
  const [searchedLot, setSearchedLot] = useState<Lot | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const searchLot = () => {
    const normalizedCode = lotCode.trim().toLocaleLowerCase();
    const result = normalizedCode
      ? lots.find((lot) => lot.id.trim().toLocaleLowerCase() === normalizedCode)
      : undefined;

    setSearchedLot(result ?? null);
    setHasSearched(true);
  };

  const handleLotCodeChange = (value: string) => {
    setLotCode(value);
    setSearchedLot(null);
    setHasSearched(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <FixedPageHeader
        title="Consultar lote"
        description="Pesquise pelo código do lote para acompanhar o status."
      />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        {dataMode === "api" && (
          <Text style={styles.apiNotice}>
            A API atual ainda não oferece consulta pública de lotes. A busca
            está disponível com os dados do modo de demonstração.
          </Text>
        )}

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Pesquisar lote</Text>
          <TextInput
            accessibilityLabel="Código do lote"
            autoCapitalize="characters"
            onChangeText={handleLotCodeChange}
            onSubmitEditing={searchLot}
            placeholder="Ex.: LOTE-001"
            placeholderTextColor={colors.muted}
            returnKeyType="search"
            value={lotCode}
            style={styles.searchInput}
          />
          <Pressable
            accessibilityRole="button"
            onPress={searchLot}
            style={({ pressed }) => [
              styles.searchButton,
              pressed && styles.searchButtonPressed,
            ]}
          >
            <Text style={styles.searchButtonText}>Pesquisar</Text>
          </Pressable>
        </View>

        {hasSearched &&
          (searchedLot ? (
            <View style={[styles.card, styles.resultCard]}>
              <Text style={styles.cardTitle}>Informações do lote</Text>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Código</Text>
                <Text style={styles.detailValue}>{searchedLot.id}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Destino</Text>
                <Text style={styles.detailValue}>
                  {searchedLot.destination}
                </Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Data</Text>
                <Text style={styles.detailValue}>{searchedLot.date}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Responsável</Text>
                <Text style={styles.detailValue}>{searchedLot.person}</Text>
              </View>
              <View style={styles.statusRow}>
                <Text style={styles.detailLabel}>Status</Text>
                <View
                  style={[
                    styles.badge,
                    searchedLot.status === "Pendente"
                      ? styles.pendingBadge
                      : searchedLot.status === "Em andamento"
                        ? styles.inProgressBadge
                        : styles.deliveredBadge,
                  ]}
                >
                  <Text
                    style={[
                      styles.badgeText,
                      searchedLot.status === "Pendente"
                        ? styles.pendingBadgeText
                        : searchedLot.status === "Em andamento"
                          ? styles.inProgressBadgeText
                          : styles.deliveredBadgeText,
                    ]}
                  >
                    {searchedLot.status}
                  </Text>
                </View>
              </View>
            </View>
          ) : (
            <Text accessibilityRole="alert" style={styles.notFoundText}>
              {lotCode.trim()
                ? "Nenhum lote encontrado com esse código."
                : "Digite o código do lote para pesquisar."}
            </Text>
          ))}
      </ScrollView>
    </SafeAreaView>
  );
}
