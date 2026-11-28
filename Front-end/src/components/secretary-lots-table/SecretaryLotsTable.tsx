import { useState, type Dispatch, type SetStateAction } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { colors } from "@/src/styles/theme";
import type { Lot, LotStatus } from "./types";
import { styles } from "./styles";

const lotStatuses: LotStatus[] = ["Pendente", "Em andamento", "Entregue"];
const statusFilters: (LotStatus | "Todos")[] = ["Todos", ...lotStatuses];

export default function SecretaryLotsTable({
  lots,
  setLots,
  readOnly = false,
}: {
  lots: Lot[];
  setLots: Dispatch<SetStateAction<Lot[]>>;
  readOnly?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [personFilter, setPersonFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState<LotStatus | "Todos">(
    "Todos",
  );
  const [dateFilter, setDateFilter] = useState("Todas");
  const [page, setPage] = useState(1);
  const [createModalVisible, setCreateModalVisible] = useState(false);
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [person, setPerson] = useState("");
  const pageSize = 2;

  const dateFilters = [
    "Todas",
    ...Array.from(new Set(lots.map((lot) => lot.date))),
  ];
  const normalizedPersonFilter = personFilter.trim().toLowerCase();
  const filteredLots = lots.filter((lot) => {
    const searchableFields =
      `${lot.id} ${lot.destination} ${lot.date} ${lot.person} ${lot.status}`.toLowerCase();

    return (
      searchableFields.includes(query.trim().toLowerCase()) &&
      lot.person.toLowerCase().includes(normalizedPersonFilter) &&
      (statusFilter === "Todos" || lot.status === statusFilter) &&
      (dateFilter === "Todas" || lot.date === dateFilter)
    );
  });
  const pageCount = Math.max(1, Math.ceil(filteredLots.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const visibleLots = filteredLots.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );
  const canCreateLot =
    destination.trim().length > 0 &&
    date.trim().length > 0 &&
    person.trim().length > 0;

  const closeCreateModal = () => {
    setCreateModalVisible(false);
    setDestination("");
    setDate("");
    setPerson("");
  };

  const createLot = () => {
    const lotDetails = {
      destination: destination.trim(),
      date: date.trim(),
      person: person.trim(),
    };

    if (!lotDetails.destination || !lotDetails.date || !lotDetails.person) {
      return;
    }

    setLots((currentLots) => {
      const lastLotNumber = currentLots.reduce((highestNumber, lot) => {
        const lotNumber = Number(lot.id.replace("LOTE-", ""));
        return Number.isNaN(lotNumber)
          ? highestNumber
          : Math.max(highestNumber, lotNumber);
      }, 0);
      const newLot: Lot = {
        id: `LOTE-${String(lastLotNumber + 1).padStart(3, "0")}`,
        ...lotDetails,
        status: "Pendente",
      };

      return [newLot, ...currentLots];
    });
    setQuery("");
    setPersonFilter("");
    setStatusFilter("Todos");
    setDateFilter("Todas");
    setPage(1);
    closeCreateModal();
  };

  return (
    <View style={styles.container}>
      {readOnly && (
        <Text style={styles.emptyText}>
          O backend não possui a entidade “lote”. A criação permanece
          desabilitada no modo API para evitar salvar dados somente em memória.
        </Text>
      )}
      <View style={styles.filtersCard}>
        <Text style={styles.sectionTitle}>Filtros</Text>
        <TextInput
          accessibilityLabel="Pesquisar lotes"
          placeholder="Pesquisar por código, destino ou status"
          placeholderTextColor={colors.muted}
          value={query}
          onChangeText={(value) => {
            setQuery(value);
            setPage(1);
          }}
          style={styles.input}
        />
        <Text style={styles.filterLabel}>Filtrar por pessoa</Text>
        <TextInput
          accessibilityLabel="Filtrar por pessoa responsável"
          placeholder="Digite o nome da pessoa"
          placeholderTextColor={colors.muted}
          value={personFilter}
          onChangeText={(value) => {
            setPersonFilter(value);
            setPage(1);
          }}
          style={styles.input}
        />
        <Text style={styles.filterLabel}>Filtrar por status</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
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
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
          {dateFilters.map((filterDate) => {
            const selected = dateFilter === filterDate;

            return (
              <Pressable
                key={filterDate}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                onPress={() => {
                  setDateFilter(filterDate);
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
                  {filterDate}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: readOnly }}
        disabled={readOnly}
        onPress={() => setCreateModalVisible(true)}
        style={[styles.createButton, readOnly && { opacity: 0.5 }]}
      >
        <Text style={styles.createButtonText}>Criar novo lote</Text>
      </Pressable>

      <View style={styles.resultsCard}>
        <Text style={styles.sectionTitle}>Lotes cadastrados</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator
          style={styles.tableScroll}
        >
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
              <Text style={[styles.cell, styles.headerCell, styles.personCell]}>
                Pessoa responsável
              </Text>
              <Text style={[styles.cell, styles.headerCell, styles.statusCell]}>
                Status
              </Text>
            </View>
            {visibleLots.length > 0 ? (
              visibleLots.map((lot) => (
                <View key={lot.id} style={styles.row}>
                  <Text style={[styles.cell, styles.idCell]}>{lot.id}</Text>
                  <Text
                    numberOfLines={1}
                    style={[styles.cell, styles.destinationCell]}
                  >
                    {lot.destination}
                  </Text>
                  <Text style={[styles.cell, styles.dateCell]}>{lot.date}</Text>
                  <Text
                    numberOfLines={1}
                    style={[styles.cell, styles.personCell]}
                  >
                    {lot.person}
                  </Text>
                  <Text style={[styles.cell, styles.statusCell]}>
                    {lot.status}
                  </Text>
                </View>
              ))
            ) : (
              <Text style={styles.emptyText}>Nenhum lote encontrado.</Text>
            )}
          </View>
        </ScrollView>
        <View style={styles.pagination}>
          <Text style={styles.resultCount}>
            {filteredLots.length} lote(s) encontrado(s)
          </Text>
          <View style={styles.paginationControls}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Página anterior"
              disabled={currentPage === 1}
              onPress={() => setPage(currentPage - 1)}
              style={[
                styles.pageButton,
                currentPage === 1 && styles.pageButtonDisabled,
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
                currentPage === pageCount && styles.pageButtonDisabled,
              ]}
            >
              <Text style={styles.pageButtonText}>Próxima</Text>
            </Pressable>
          </View>
        </View>
      </View>

      <Modal
        visible={createModalVisible}
        transparent
        animationType="slide"
        onRequestClose={closeCreateModal}
      >
        <View style={styles.modalOverlay}>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            style={styles.modalScroll}
            contentContainerStyle={styles.modalScrollContent}
          >
            <View style={styles.modalCard}>
              <Text style={styles.modalTitle}>Criar novo lote</Text>
              <Text style={styles.modalDescription}>
                Informe o destino, a data e a pessoa responsável pelo lote.
              </Text>
              <Text style={styles.inputLabel}>Destino</Text>
              <TextInput
                accessibilityLabel="Destino do lote"
                autoCapitalize="words"
                placeholder="Ex.: Centro"
                placeholderTextColor={colors.muted}
                value={destination}
                onChangeText={setDestination}
                style={styles.input}
              />
              <Text style={styles.inputLabel}>Data</Text>
              <TextInput
                accessibilityLabel="Data do lote"
                placeholder="Ex.: Hoje ou 27/11/2026"
                placeholderTextColor={colors.muted}
                value={date}
                onChangeText={setDate}
                style={styles.input}
              />
              <Text style={styles.inputLabel}>Atribuir para pessoa</Text>
              <TextInput
                accessibilityLabel="Pessoa responsável pelo lote"
                autoCapitalize="words"
                placeholder="Nome da pessoa responsável"
                placeholderTextColor={colors.muted}
                value={person}
                onChangeText={setPerson}
                style={styles.input}
              />
              <Text style={styles.modalFootnote}>
                O lote será criado com status Pendente.
              </Text>
              <View style={styles.modalActions}>
                <Pressable
                  accessibilityRole="button"
                  onPress={closeCreateModal}
                  style={[styles.modalButton, styles.cancelButton]}
                >
                  <Text style={styles.cancelButtonText}>Cancelar</Text>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  disabled={!canCreateLot}
                  onPress={createLot}
                  style={[
                    styles.modalButton,
                    styles.submitButton,
                    !canCreateLot && styles.submitButtonDisabled,
                  ]}
                >
                  <Text style={styles.submitButtonText}>Criar lote</Text>
                </Pressable>
              </View>
            </View>
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}
