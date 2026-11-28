import { useDashboardData } from "@/src/contexts/dashboard-data-context";
import { useState } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { colors } from "@/src/styles/theme";
import DeliveryRow from "../delivery-row/DeliveryRow";
import type { DeliveryStatus } from "./types";
import { styles } from "./styles";

const statusOptions: DeliveryStatus[] = [
  "Pendente",
  "Em andamento",
  "Entregue",
  "Falhou",
];
const statusFilters: (DeliveryStatus | "Todos")[] = ["Todos", ...statusOptions];

export default function DeliveryTable() {
  const {
    deliveries,
    deliveriesLoading,
    deliveriesError,
    refreshDeliveries,
    changeDeliveryStatus,
  } = useDashboardData();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<DeliveryStatus | "Todos">(
    "Todos",
  );
  const [dateFilter, setDateFilter] = useState("Todas");
  const [page, setPage] = useState(1);
  const pageSize = 2;
  const [selectedDeliveryId, setSelectedDeliveryId] = useState<string | null>(
    null,
  );
  const [statusModalVisible, setStatusModalVisible] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<DeliveryStatus | null>(
    null,
  );
  const [failureNote, setFailureNote] = useState("");
  const [statusChangeBusy, setStatusChangeBusy] = useState(false);
  const [statusChangeError, setStatusChangeError] = useState<string | null>(
    null,
  );
  const dateFilters = [
    "Todas",
    ...new Set(deliveries.map((item) => item.date)),
  ];
  const selectedDelivery = deliveries.find(
    (delivery) => delivery.id === selectedDeliveryId,
  );
  const allowedStatuses: DeliveryStatus[] =
    selectedDelivery?.status === "Pendente"
      ? ["Em andamento", "Falhou"]
      : selectedDelivery?.status === "Em andamento"
        ? ["Entregue", "Falhou"]
        : [];

  const filteredDeliveries = deliveries.filter((delivery) => {
    const searchableFields =
      `${delivery.id} ${delivery.destination} ${delivery.date} ${delivery.status}`.toLowerCase();

    return (
      searchableFields.includes(query.trim().toLowerCase()) &&
      (statusFilter === "Todos" || delivery.status === statusFilter) &&
      (dateFilter === "Todas" || delivery.date === dateFilter)
    );
  });
  const pageCount = Math.max(
    1,
    Math.ceil(filteredDeliveries.length / pageSize),
  );
  const currentPage = Math.min(page, pageCount);
  const paginatedDeliveries = filteredDeliveries.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  const openStatusModal = () => {
    if (selectedDeliveryId === null) return;
    setSelectedStatus(null);
    setStatusModalVisible(true);
  };

  const closeStatusModal = () => {
    setStatusModalVisible(false);
    setSelectedStatus(null);
    setFailureNote("");
    setStatusChangeError(null);
  };

  const confirmStatusChange = async () => {
    if (selectedDeliveryId === null || selectedStatus === null) return;
    if (selectedStatus === "Falhou" && !failureNote.trim()) {
      setStatusChangeError("Informe o motivo da falha.");
      return;
    }

    setStatusChangeError(null);
    setStatusChangeBusy(true);
    try {
      await changeDeliveryStatus(
        selectedDeliveryId,
        selectedStatus,
        selectedStatus === "Falhou" ? failureNote.trim() : undefined,
      );
      setPage(1);
      closeStatusModal();
    } catch (error) {
      setStatusChangeError(
        error instanceof Error
          ? error.message
          : "Não foi possível atualizar o status.",
      );
    } finally {
      setStatusChangeBusy(false);
    }
  };

  return (
    <>
      {deliveriesError && (
        <View
          style={{
            marginBottom: 12,
            padding: 12,
            borderWidth: 1,
            borderColor: colors.border,
            borderRadius: 8,
            backgroundColor: colors.surface,
          }}
        >
          <Text style={{ color: colors.text }}>{deliveriesError}</Text>
          <Pressable
            accessibilityRole="button"
            disabled={deliveriesLoading}
            onPress={() => void refreshDeliveries()}
            style={{ marginTop: 8 }}
          >
            <Text style={{ color: colors.primary }}>
              {deliveriesLoading ? "Carregando..." : "Tentar novamente"}
            </Text>
          </Pressable>
        </View>
      )}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Filtros</Text>
        <TextInput
          accessibilityLabel="Pesquisar entregas"
          placeholder="Pesquisar por código, destino ou status"
          placeholderTextColor={colors.muted}
          value={query}
          onChangeText={(value) => {
            setQuery(value);
            setPage(1);
          }}
          style={styles.searchInput}
        />
        <Text style={styles.filterLabel}>Filtrar por status</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[styles.filterRow, { flexWrap: "nowrap" }]}
        >
          {statusFilters.map((status) => {
            const selected = statusFilter === status;

            return (
              <Pressable
                key={status}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                onPress={() => {
                  setStatusFilter(status);
                  setPage(1);
                }}
                style={[styles.filterChip, selected && styles.activeFilterChip]}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    selected && styles.activeFilterChipText,
                  ]}
                >
                  {status}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
        <Text style={styles.filterLabel}>Filtrar por data</Text>
        <View style={styles.filterRow}>
          {dateFilters.map((date) => {
            const selected = dateFilter === date;

            return (
              <Pressable
                key={date}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                onPress={() => {
                  setDateFilter(date);
                  setPage(1);
                }}
                style={[styles.filterChip, selected && styles.activeFilterChip]}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    selected && styles.activeFilterChipText,
                  ]}
                >
                  {date}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Resultado</Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator
            style={styles.tableScroll}
          >
            <View>
              <View style={[styles.row, styles.headerRow]}>
                <Text style={[styles.headerCell, styles.idCell]}>Código</Text>
                <Text style={[styles.headerCell, styles.destinationCell]}>
                  Destino
                </Text>
                <Text style={[styles.headerCell, styles.dateCell]}>Data</Text>
                <Text style={[styles.headerCell, styles.statusCell]}>
                  Status
                </Text>
              </View>
              {deliveriesLoading ? (
                <Text style={styles.emptyText}>Carregando entregas...</Text>
              ) : paginatedDeliveries.length > 0 ? (
                paginatedDeliveries.map((delivery) => (
                  <DeliveryRow
                    key={delivery.id}
                    delivery={delivery}
                    selected={selectedDeliveryId === delivery.id}
                    onSelect={setSelectedDeliveryId}
                  />
                ))
              ) : (
                <Text style={styles.emptyText}>
                  Nenhuma entrega encontrada.
                </Text>
              )}
            </View>
          </ScrollView>
        </View>
        <View style={styles.card}>
          <View style={styles.paginationControls}>
            <Text style={styles.resultCount}>
              {filteredDeliveries.length} entrega(s) encontrada(s)
            </Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Página anterior"
              disabled={currentPage === 1}
              onPress={() => setPage(currentPage - 1)}
              style={[
                styles.pageButton,
                currentPage === 1 && styles.disabledPageButton,
              ]}
            >
              <Text style={styles.pageButtonText}>Anterior</Text>
            </Pressable>
            <Text style={styles.pageText}>
              {currentPage} / {pageCount}
            </Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Próxima página"
              disabled={currentPage === pageCount}
              onPress={() => setPage(currentPage + 1)}
              style={[
                styles.pageButton,
                currentPage === pageCount && styles.disabledPageButton,
              ]}
            >
              <Text style={styles.pageButtonText}>Próxima</Text>
            </Pressable>
          </View>
        </View>
      </View>

      <View style={styles.statusActionRow}>
        <Text style={styles.selectionHint}>
          {selectedDelivery
            ? `Entrega selecionada: ${selectedDelivery.id}`
            : "Selecione uma entrega na tabela."}
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Alterar status da entrega selecionada"
          disabled={selectedDeliveryId === null || allowedStatuses.length === 0}
          onPress={openStatusModal}
          style={[
            styles.statusActionButton,
            (selectedDeliveryId === null || allowedStatuses.length === 0) &&
              styles.disabledStatusActionButton,
          ]}
        >
          <Text style={styles.statusActionButtonText}>Alterar Status</Text>
        </Pressable>
      </View>

      <Modal
        visible={statusModalVisible}
        transparent
        animationType="fade"
        onRequestClose={closeStatusModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Alterar status da entrega</Text>
            <Text style={styles.modalDescription}>
              Entrega {selectedDelivery?.id}. Status atual:{" "}
              {selectedDelivery?.status ?? "desconhecido"}. Para qual status
              deseja transferi-la?
            </Text>
            {allowedStatuses.map((status) => {
              const isSelected = selectedStatus === status;

              return (
                <Pressable
                  key={status}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: isSelected }}
                  onPress={() => setSelectedStatus(status)}
                  style={[
                    styles.statusOption,
                    isSelected && styles.selectedStatusOption,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusOptionText,
                      isSelected && styles.selectedStatusOptionText,
                    ]}
                  >
                    {status}
                  </Text>
                  {isSelected && (
                    <Text style={styles.selectedStatusBadge}>Selecionado</Text>
                  )}
                </Pressable>
              );
            })}
            {selectedStatus === "Falhou" && (
              <TextInput
                accessibilityLabel="Motivo da falha na entrega"
                placeholder="Informe o motivo da falha"
                placeholderTextColor={colors.muted}
                value={failureNote}
                onChangeText={setFailureNote}
                style={styles.searchInput}
              />
            )}
            {statusChangeError && (
              <Text accessibilityRole="alert" style={{ color: colors.danger }}>
                {statusChangeError}
              </Text>
            )}
            <View style={styles.modalActions}>
              <Pressable
                accessibilityRole="button"
                disabled={statusChangeBusy}
                onPress={closeStatusModal}
                style={[styles.modalButton, styles.cancelButton]}
              >
                <Text style={styles.cancelButtonText}>Cancelar</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                disabled={
                  statusChangeBusy ||
                  selectedStatus === null ||
                  (selectedStatus === "Falhou" && !failureNote.trim())
                }
                onPress={() => void confirmStatusChange()}
                style={[
                  styles.modalButton,
                  styles.confirmButton,
                  (selectedStatus === null ||
                    (selectedStatus === "Falhou" && !failureNote.trim())) &&
                    styles.disabledConfirmButton,
                ]}
              >
                <Text style={styles.confirmButtonText}>Confirmar</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}
