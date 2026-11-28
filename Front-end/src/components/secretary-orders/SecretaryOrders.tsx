import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import {
  customersService,
  deliveriesService,
  ordersService,
  productsService,
} from "@/src/services/api/resources-service";
import { getErrorMessage } from "@/src/services/api/api-error";
import type {
  Customer,
  Delivery,
  Order,
  Product,
} from "@/src/services/api/types";
import { colors } from "@/src/styles/theme";

type Props = { mode: "orders" | "deliveries" };

const initialCustomer = {
  name: "",
  phone: "",
  street: "",
  number: "",
  neighborhood: "",
  city: "Recife",
  complement: "",
  reference: "",
};

function nextOrderStatuses(status: Order["status"]): Order["status"][] {
  if (status === "RECEIVED") return ["PREPARING", "CANCELLED"];
  if (status === "PREPARING") return ["READY", "CANCELLED"];
  return [];
}

function statusLabel(status: Order["status"] | Delivery["status"]) {
  const labels: Record<string, string> = {
    RECEIVED: "Recebido",
    PREPARING: "Em preparação",
    READY: "Pronto",
    IN_DELIVERY: "Em entrega",
    COMPLETED: "Concluído",
    CANCELLED: "Cancelado",
    ASSIGNED: "Atribuída",
    OUT_FOR_DELIVERY: "Saiu para entrega",
    DELIVERED: "Entregue",
    FAILED: "Falhou",
  };
  return labels[status] ?? status;
}

function InputField({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType,
  multiline,
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
  keyboardType?: "default" | "phone-pad" | "decimal-pad" | "number-pad";
  multiline?: boolean;
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        keyboardType={keyboardType}
        multiline={multiline}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        value={value}
        style={[styles.input, multiline && styles.multiline]}
      />
    </View>
  );
}

export default function SecretaryOrders({ mode }: Props) {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [deliveries, setDeliveries] = useState<Delivery[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [customerFormOpen, setCustomerFormOpen] = useState(false);
  const [productFormOpen, setProductFormOpen] = useState(false);
  const [customerForm, setCustomerForm] = useState(initialCustomer);
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [productDescription, setProductDescription] = useState("");
  const [selectedCustomerId, setSelectedCustomerId] = useState("");
  const [selectedProductId, setSelectedProductId] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [notes, setNotes] = useState("");
  const [courierIds, setCourierIds] = useState<Record<string, string>>({});
  const [assigningOrderId, setAssigningOrderId] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [nextCustomers, nextProducts, nextOrders, nextDeliveries] =
        await Promise.all([
          customersService.list(),
          productsService.list(),
          ordersService.list(),
          deliveriesService.list(),
        ]);
      setCustomers(nextCustomers);
      setProducts(nextProducts);
      setOrders(nextOrders);
      setDeliveries(nextDeliveries);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(refresh);
  }, [refresh]);

  const customerById = useMemo(
    () => new Map(customers.map((customer) => [customer.id, customer])),
    [customers],
  );
  const productById = useMemo(
    () => new Map(products.map((product) => [product.id, product])),
    [products],
  );

  const perform = async (operation: () => Promise<void>) => {
    setBusy(true);
    setError(null);
    try {
      await operation();
    } catch (operationError) {
      setError(getErrorMessage(operationError));
    } finally {
      setBusy(false);
    }
  };

  const createCustomer = () => {
    const required = [
      customerForm.name,
      customerForm.phone,
      customerForm.street,
      customerForm.number,
      customerForm.neighborhood,
      customerForm.city,
    ];
    if (required.some((value) => !value.trim())) {
      setError(
        "Preencha nome, telefone e todos os campos obrigatórios do endereço.",
      );
      return;
    }

    void perform(async () => {
      const customer = await customersService.create({
        ...customerForm,
        name: customerForm.name.trim(),
        phone: customerForm.phone.trim(),
        street: customerForm.street.trim(),
        number: customerForm.number.trim(),
        neighborhood: customerForm.neighborhood.trim(),
        city: customerForm.city.trim(),
        complement: customerForm.complement.trim() || null,
        reference: customerForm.reference.trim() || null,
      });
      setCustomers((current) => [customer, ...current]);
      setSelectedCustomerId(customer.id);
      setCustomerForm(initialCustomer);
      setCustomerFormOpen(false);
    });
  };

  const createProduct = () => {
    const normalizedPrice = productPrice.trim().replace(",", ".");
    if (productName.trim().length < 2) {
      setError("O nome do produto deve ter pelo menos 2 caracteres.");
      return;
    }
    if (!/^\d{1,10}(?:\.\d{1,2})?$/.test(normalizedPrice)) {
      setError("Informe um preço válido, com no máximo duas casas decimais.");
      return;
    }

    void perform(async () => {
      const product = await productsService.create({
        name: productName.trim(),
        price: normalizedPrice,
        description: productDescription.trim() || null,
        active: true,
      });
      setProducts((current) => [product, ...current]);
      setSelectedProductId(product.id);
      setProductName("");
      setProductPrice("");
      setProductDescription("");
      setProductFormOpen(false);
    });
  };

  const createOrder = () => {
    const parsedQuantity = Number(quantity);
    if (!selectedCustomerId || !selectedProductId) {
      setError("Selecione um destinatário e ao menos um produto.");
      return;
    }
    if (
      !Number.isInteger(parsedQuantity) ||
      parsedQuantity < 1 ||
      parsedQuantity > 10000
    ) {
      setError("A quantidade deve ser um número inteiro entre 1 e 10000.");
      return;
    }

    void perform(async () => {
      const order = await ordersService.create({
        customerId: selectedCustomerId,
        items: [{ productId: selectedProductId, quantity: parsedQuantity }],
        ...(notes.trim() ? { notes: notes.trim() } : {}),
      });
      setOrders((current) => [order, ...current]);
      setSelectedCustomerId("");
      setSelectedProductId("");
      setQuantity("1");
      setNotes("");
    });
  };

  const changeOrderStatus = (order: Order, status: Order["status"]) => {
    void perform(async () => {
      const updated = await ordersService.update(order.id, { status });
      setOrders((current) =>
        current.map((item) => (item.id === updated.id ? updated : item)),
      );
    });
  };

  const assignDelivery = (order: Order) => {
    const courierId = courierIds[order.id]?.trim() ?? "";
    if (!courierId) {
      setError("Informe o UUID de uma conta de entregador ativa.");
      return;
    }

    setAssigningOrderId(order.id);
    void perform(async () => {
      const delivery = await ordersService.createDelivery(order.id, courierId);
      setDeliveries((current) => [delivery, ...current]);
      setAssigningOrderId(null);
    }).finally(() => setAssigningOrderId(null));
  };

  const formCard = (title: string, children: React.ReactNode) => (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );

  return (
    <View style={styles.container}>
      {error && (
        <View style={styles.errorCard}>
          <Text accessibilityRole="alert" style={styles.errorText}>
            {error}
          </Text>
          <Pressable disabled={loading} onPress={() => void refresh()}>
            <Text style={styles.linkText}>Atualizar dados</Text>
          </Pressable>
        </View>
      )}
      <Pressable
        accessibilityRole="button"
        disabled={loading || busy}
        onPress={() => void refresh()}
        style={styles.refreshButton}
      >
        <Text style={styles.linkText}>
          {loading ? "Sincronizando com a API..." : "Atualizar dados"}
        </Text>
      </Pressable>

      {mode === "orders" ? (
        <>
          {formCard(
            "Novo pedido",
            <>
              <Text style={styles.label}>Destinatário</Text>
              <View style={styles.choiceList}>
                {customers.map((customer) => (
                  <Pressable
                    key={customer.id}
                    onPress={() => setSelectedCustomerId(customer.id)}
                    style={[
                      styles.choice,
                      selectedCustomerId === customer.id &&
                        styles.choiceSelected,
                    ]}
                  >
                    <Text style={styles.choiceText}>{customer.name}</Text>
                  </Pressable>
                ))}
                {customers.length === 0 && (
                  <Text style={styles.mutedText}>
                    Cadastre um destinatário abaixo.
                  </Text>
                )}
              </View>
              <Text style={styles.label}>Produto</Text>
              <View style={styles.choiceList}>
                {products
                  .filter((product) => product.active)
                  .map((product) => (
                    <Pressable
                      key={product.id}
                      onPress={() => setSelectedProductId(product.id)}
                      style={[
                        styles.choice,
                        selectedProductId === product.id &&
                          styles.choiceSelected,
                      ]}
                    >
                      <Text style={styles.choiceText}>
                        {product.name} · R$ {product.price.replace(".", ",")}
                      </Text>
                    </Pressable>
                  ))}
                {products.filter((product) => product.active).length === 0 && (
                  <Text style={styles.mutedText}>
                    Cadastre um produto abaixo.
                  </Text>
                )}
              </View>
              <InputField
                label="Quantidade"
                keyboardType="number-pad"
                onChangeText={setQuantity}
                value={quantity}
              />
              <InputField
                label="Observações (opcional)"
                multiline
                onChangeText={setNotes}
                value={notes}
              />
              <ActionButton
                disabled={busy || loading}
                label={busy ? "Salvando..." : "Criar pedido"}
                onPress={createOrder}
              />
            </>,
          )}

          <View style={styles.row}>
            <ActionButton
              label={
                customerFormOpen
                  ? "Fechar destinatário"
                  : "Cadastrar destinatário"
              }
              onPress={() => setCustomerFormOpen((open) => !open)}
              secondary
            />
            <ActionButton
              label={productFormOpen ? "Fechar produto" : "Cadastrar produto"}
              onPress={() => setProductFormOpen((open) => !open)}
              secondary
            />
          </View>
          {customerFormOpen &&
            formCard(
              "Novo destinatário",
              <>
                <InputField
                  label="Nome"
                  onChangeText={(name) =>
                    setCustomerForm((form) => ({ ...form, name }))
                  }
                  value={customerForm.name}
                />
                <InputField
                  label="Telefone"
                  keyboardType="phone-pad"
                  onChangeText={(phone) =>
                    setCustomerForm((form) => ({ ...form, phone }))
                  }
                  value={customerForm.phone}
                />
                <InputField
                  label="Rua"
                  onChangeText={(street) =>
                    setCustomerForm((form) => ({ ...form, street }))
                  }
                  value={customerForm.street}
                />
                <InputField
                  label="Número"
                  onChangeText={(number) =>
                    setCustomerForm((form) => ({ ...form, number }))
                  }
                  value={customerForm.number}
                />
                <InputField
                  label="Bairro"
                  onChangeText={(neighborhood) =>
                    setCustomerForm((form) => ({ ...form, neighborhood }))
                  }
                  value={customerForm.neighborhood}
                />
                <InputField
                  label="Cidade"
                  onChangeText={(city) =>
                    setCustomerForm((form) => ({ ...form, city }))
                  }
                  value={customerForm.city}
                />
                <InputField
                  label="Complemento (opcional)"
                  onChangeText={(complement) =>
                    setCustomerForm((form) => ({ ...form, complement }))
                  }
                  value={customerForm.complement}
                />
                <InputField
                  label="Referência (opcional)"
                  onChangeText={(reference) =>
                    setCustomerForm((form) => ({ ...form, reference }))
                  }
                  value={customerForm.reference}
                />
                <ActionButton
                  disabled={busy}
                  label="Salvar destinatário"
                  onPress={createCustomer}
                />
              </>,
            )}
          {productFormOpen &&
            formCard(
              "Novo produto",
              <>
                <InputField
                  label="Nome do produto"
                  onChangeText={setProductName}
                  value={productName}
                />
                <InputField
                  label="Preço (R$)"
                  keyboardType="decimal-pad"
                  onChangeText={setProductPrice}
                  value={productPrice}
                  placeholder="Ex.: 25,90"
                />
                <InputField
                  label="Descrição (opcional)"
                  multiline
                  onChangeText={setProductDescription}
                  value={productDescription}
                />
                <ActionButton
                  disabled={busy}
                  label="Salvar produto"
                  onPress={createProduct}
                />
              </>,
            )}
          <Text style={styles.sectionTitle}>Pedidos</Text>
          {loading && orders.length === 0 ? (
            <ActivityIndicator color={colors.primary} />
          ) : orders.length === 0 ? (
            <Text style={styles.mutedText}>Nenhum pedido cadastrado.</Text>
          ) : (
            orders.map((order) => {
              const customer = customerById.get(order.customerId);
              const delivery = deliveries.find(
                (item) => item.orderId === order.id,
              );
              return (
                <View key={order.id} style={styles.card}>
                  <Text style={styles.orderTitle}>
                    {customer?.name ?? "Destinatário indisponível"}
                  </Text>
                  <Text style={styles.mutedText}>Pedido {order.id}</Text>
                  <Text style={styles.mutedText}>
                    {order.items
                      .map(
                        (item) =>
                          `${productById.get(item.productId)?.name ?? "Produto"} × ${item.quantity}`,
                      )
                      .join(", ")}
                  </Text>
                  <Text style={styles.total}>
                    Total: R$ {order.total.replace(".", ",")}
                  </Text>
                  <Text style={styles.status}>
                    Status: {statusLabel(order.status)}
                  </Text>
                  {delivery && (
                    <Text style={styles.mutedText}>
                      Entrega: {statusLabel(delivery.status)} · Rastreamento{" "}
                      {delivery.trackingCode}
                    </Text>
                  )}
                  {nextOrderStatuses(order.status).map((status) => (
                    <ActionButton
                      key={status}
                      disabled={busy}
                      label={`Alterar para ${statusLabel(status)}`}
                      onPress={() => changeOrderStatus(order, status)}
                      secondary
                    />
                  ))}
                  {order.status === "READY" && !delivery && (
                    <>
                      <InputField
                        label="UUID do entregador"
                        onChangeText={(value) =>
                          setCourierIds((current) => ({
                            ...current,
                            [order.id]: value,
                          }))
                        }
                        value={courierIds[order.id] ?? ""}
                        placeholder="UUID fornecido pela equipe"
                      />
                      <Text style={styles.mutedText}>
                        A API não lista entregadores. Use o UUID da conta ativa
                        fornecido pela equipe.
                      </Text>
                      <ActionButton
                        disabled={busy || assigningOrderId === order.id}
                        label={
                          assigningOrderId === order.id
                            ? "Atribuindo..."
                            : "Atribuir entrega"
                        }
                        onPress={() => assignDelivery(order)}
                      />
                    </>
                  )}
                </View>
              );
            })
          )}
        </>
      ) : (
        <>
          <Text style={styles.sectionTitle}>Entregas dos pedidos</Text>
          {loading && deliveries.length === 0 ? (
            <ActivityIndicator color={colors.primary} />
          ) : deliveries.length === 0 ? (
            <Text style={styles.mutedText}>Nenhuma entrega cadastrada.</Text>
          ) : (
            deliveries.map((delivery) => {
              const order = orders.find((item) => item.id === delivery.orderId);
              const customer = order
                ? customerById.get(order.customerId)
                : null;
              return (
                <View key={delivery.id} style={styles.card}>
                  <Text style={styles.orderTitle}>
                    {customer?.name ?? "Destinatário indisponível"}
                  </Text>
                  <Text style={styles.mutedText}>Entrega {delivery.id}</Text>
                  <Text style={styles.status}>
                    Status: {statusLabel(delivery.status)}
                  </Text>
                  <Text style={styles.mutedText}>
                    Rastreamento: {delivery.trackingCode}
                  </Text>
                  <Text style={styles.mutedText}>
                    {[
                      delivery.addressSnapshot.street,
                      delivery.addressSnapshot.number,
                      delivery.addressSnapshot.neighborhood,
                      delivery.addressSnapshot.city,
                    ]
                      .filter(Boolean)
                      .join(", ")}
                  </Text>
                </View>
              );
            })
          )}
        </>
      )}
    </View>
  );
}

function ActionButton({
  label,
  onPress,
  disabled = false,
  secondary = false,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  secondary?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={[
        styles.button,
        secondary && styles.secondaryButton,
        disabled && styles.disabled,
      ]}
    >
      <Text
        style={[styles.buttonText, secondary && styles.secondaryButtonText]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = {
  container: { gap: 12, paddingBottom: 16 },
  card: {
    gap: 9,
    marginBottom: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    backgroundColor: colors.surface,
  },
  sectionTitle: {
    marginVertical: 6,
    color: colors.text,
    fontSize: 18,
    fontWeight: "700" as const,
  },
  orderTitle: { color: colors.text, fontSize: 16, fontWeight: "700" as const },
  label: { color: colors.text, fontSize: 14, fontWeight: "600" as const },
  mutedText: { color: colors.muted, fontSize: 13, lineHeight: 19 },
  total: { color: colors.primary, fontSize: 15, fontWeight: "700" as const },
  status: { color: colors.text, fontWeight: "600" as const },
  field: { gap: 5, marginTop: 4 },
  input: {
    minHeight: 44,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 7,
    color: colors.text,
    backgroundColor: colors.background,
  },
  multiline: {
    minHeight: 74,
    paddingTop: 10,
    textAlignVertical: "top" as const,
  },
  choiceList: {
    gap: 7,
    flexDirection: "row" as const,
    flexWrap: "wrap" as const,
  },
  choice: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 7,
    backgroundColor: colors.background,
  },
  choiceSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight,
  },
  choiceText: { color: colors.text, fontSize: 13 },
  row: { gap: 8, flexDirection: "row" as const },
  button: {
    minHeight: 42,
    alignItems: "center" as const,
    justifyContent: "center" as const,
    paddingHorizontal: 10,
    borderRadius: 7,
    backgroundColor: colors.primary,
  },
  buttonText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: "700" as const,
    textAlign: "center" as const,
  },
  secondaryButton: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  secondaryButtonText: { color: colors.primary },
  disabled: { opacity: 0.6 },
  errorCard: {
    gap: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.danger,
    borderRadius: 8,
  },
  errorText: { color: colors.danger, fontSize: 14 },
  linkText: { color: colors.primary, fontWeight: "600" as const },
  refreshButton: { alignSelf: "flex-start" as const, padding: 4 },
};
