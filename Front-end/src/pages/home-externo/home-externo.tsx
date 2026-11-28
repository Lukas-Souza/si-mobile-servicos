import { useEffect, useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import FixedPageHeader from "@/src/components/fixed-page-header/FixedPageHeader";
import { useDashboardData } from "@/src/contexts/dashboard-data-context";
import type { Lot } from "@/src/components/secretary-lots-table/types";
import { colors } from "@/src/styles/theme";
import { styles } from "./home-externo.styles";
import { trackingService } from "@/src/services/api/resources-service";
import { ApiError, getErrorMessage } from "@/src/services/api/api-error";
import { DATA_MODE } from "@/src/services/api/config";
import type { Tracking } from "@/src/services/api/types";

const trackingLabels: Record<Tracking["status"], string> = {
  ASSIGNED: "Entrega atribuída",
  OUT_FOR_DELIVERY: "Saiu para entrega",
  DELIVERED: "Entregue",
  FAILED: "Entrega não concluída",
};

export default function HomeExterno() {
  const { lots } = useDashboardData();
  const [lotCode, setLotCode] = useState("");
  const [searchedLot, setSearchedLot] = useState<Lot | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [tracking, setTracking] = useState<Tracking | null>(null);
  const [trackingError, setTrackingError] = useState<string | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [retryAfterSeconds, setRetryAfterSeconds] = useState(0);

  useEffect(() => {
    if (retryAfterSeconds <= 0) return;
    const timer = setTimeout(
      () => setRetryAfterSeconds((seconds) => Math.max(0, seconds - 1)),
      1000,
    );
    return () => clearTimeout(timer);
  }, [retryAfterSeconds]);

  const searchLot = async () => {
    if (isSearching || retryAfterSeconds > 0) return;
    const normalizedCode = lotCode.trim().toLocaleLowerCase();
    if (DATA_MODE === "api") {
      setTracking(null);
      setTrackingError(null);
      setHasSearched(true);
      if (!normalizedCode) {
        setTrackingError("Informe o código de rastreamento.");
        return;
      }

      setIsSearching(true);
      try {
        setTracking(await trackingService.get(lotCode.trim()));
      } catch (requestError) {
        setTrackingError(getErrorMessage(requestError));
        if (
          requestError instanceof ApiError &&
          requestError.status === 429 &&
          requestError.retryAfter !== null
        ) {
          setRetryAfterSeconds(Math.max(1, requestError.retryAfter));
        }
      } finally {
        setIsSearching(false);
      }
      return;
    }

    const result = normalizedCode
      ? lots.find((lot) => lot.id.trim().toLocaleLowerCase() === normalizedCode)
      : undefined;

    setSearchedLot(result ?? null);
    setHasSearched(true);
  };

  const handleLotCodeChange = (value: string) => {
    setLotCode(value);
    setSearchedLot(null);
    setTracking(null);
    setTrackingError(null);
    setHasSearched(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <FixedPageHeader
        title={DATA_MODE === "api" ? "Rastrear encomenda" : "Consultar lote"}
        description={
          DATA_MODE === "api"
            ? "Informe o código de rastreamento fornecido pelo atendente."
            : "Pesquise pelo código do lote para acompanhar o status."
        }
      />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.card}>
          <Text style={styles.cardTitle}>
            {DATA_MODE === "api" ? "Código de rastreamento" : "Pesquisar lote"}
          </Text>
          <TextInput
            accessibilityLabel={
              DATA_MODE === "api" ? "Código de rastreamento" : "Código do lote"
            }
            autoCapitalize={DATA_MODE === "api" ? "none" : "characters"}
            onChangeText={handleLotCodeChange}
            onSubmitEditing={() => void searchLot()}
            placeholder={
              DATA_MODE === "api" ? "Cole o código UUID" : "Ex.: LOTE-001"
            }
            placeholderTextColor={colors.muted}
            returnKeyType="search"
            value={lotCode}
            style={styles.searchInput}
          />
          <Pressable
            accessibilityRole="button"
            disabled={isSearching || retryAfterSeconds > 0}
            onPress={() => void searchLot()}
            style={({ pressed }) => [
              styles.searchButton,
              pressed && styles.searchButtonPressed,
              (isSearching || retryAfterSeconds > 0) && { opacity: 0.6 },
            ]}
          >
            <Text style={styles.searchButtonText}>
              {isSearching
                ? "Consultando..."
                : retryAfterSeconds > 0
                  ? `Tente novamente em ${retryAfterSeconds}s`
                  : "Pesquisar"}
            </Text>
          </Pressable>
        </View>

        {DATA_MODE === "api" && hasSearched && trackingError && (
          <Text accessibilityRole="alert" style={styles.notFoundText}>
            {trackingError}
          </Text>
        )}
        {DATA_MODE === "api" && tracking && (
          <View style={[styles.card, styles.resultCard]}>
            <Text style={styles.cardTitle}>Acompanhamento</Text>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Status</Text>
              <Text style={styles.detailValue}>
                {trackingLabels[tracking.status]}
              </Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Criada em</Text>
              <Text style={styles.detailValue}>
                {new Date(tracking.createdAt).toLocaleString("pt-BR")}
              </Text>
            </View>
            {tracking.deliveredAt && (
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Entregue em</Text>
                <Text style={styles.detailValue}>
                  {new Date(tracking.deliveredAt).toLocaleString("pt-BR")}
                </Text>
              </View>
            )}
            <Text style={[styles.detailLabel, { marginTop: 12 }]}>
              Histórico
            </Text>
            {tracking.history.map((event, index) => (
              <View
                key={`${event.status}-${event.changedAt}-${index}`}
                style={styles.detailRow}
              >
                <Text style={styles.detailLabel}>
                  {trackingLabels[event.status]}
                </Text>
                <Text style={styles.detailValue}>
                  {new Date(event.changedAt).toLocaleString("pt-BR")}
                </Text>
              </View>
            ))}
          </View>
        )}

        {DATA_MODE === "demo" &&
          hasSearched &&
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
