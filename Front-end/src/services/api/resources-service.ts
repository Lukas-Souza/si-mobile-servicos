import { apiRequest } from "./api-client";
import type {
  CreateOrderInput,
  Customer,
  CustomerInput,
  Delivery,
  DeliveryStatus,
  Order,
  OrderStatus,
  Product,
  ProductInput,
  Tracking,
} from "./types";

function createCrudService<Entity, CreateInput, UpdateInput>(
  resource: string,
  listEnvelope: string,
  entityEnvelope: string,
) {
  const unwrap = (response: Record<string, Entity>) => {
    const entity = response?.[entityEnvelope];
    if (entity === undefined || entity === null) {
      throw new Error(`A resposta de ${resource} não corresponde ao contrato.`);
    }
    return entity;
  };
  return {
    list: async () => {
      const response = await apiRequest<Record<string, Entity[]>>(
        `/${resource}`,
      );
      const entities = response?.[listEnvelope];
      if (!Array.isArray(entities)) {
        throw new Error(`A lista de ${resource} não corresponde ao contrato.`);
      }
      return entities;
    },
    get: async (id: string) => {
      const response = await apiRequest<Record<string, Entity>>(
        `/${resource}/${encodeURIComponent(id)}`,
      );
      return unwrap(response);
    },
    create: async (input: CreateInput) => {
      const response = await apiRequest<Record<string, Entity>>(
        `/${resource}`,
        { method: "POST", body: JSON.stringify(input) },
      );
      return unwrap(response);
    },
    update: async (id: string, input: UpdateInput) => {
      const response = await apiRequest<Record<string, Entity>>(
        `/${resource}/${encodeURIComponent(id)}`,
        { method: "PATCH", body: JSON.stringify(input) },
      );
      return unwrap(response);
    },
  };
}

export const customersService = createCrudService<
  Customer,
  CustomerInput,
  Partial<CustomerInput>
>("customers", "customers", "customer");

export const productsService = createCrudService<
  Product,
  ProductInput,
  Partial<ProductInput>
>("products", "products", "product");

export const ordersService = {
  list: async () => {
    const response = await apiRequest<{ orders: Order[] }>("/orders");
    if (!Array.isArray(response?.orders)) {
      throw new Error("A lista de pedidos não corresponde ao contrato.");
    }
    return response.orders;
  },
  get: async (id: string) => {
    const response = await apiRequest<{ order: Order }>(
      `/orders/${encodeURIComponent(id)}`,
    );
    return response.order;
  },
  create: async (input: CreateOrderInput) => {
    const response = await apiRequest<{ order: Order }>("/orders", {
      method: "POST",
      body: JSON.stringify(input),
    });
    return response.order;
  },
  update: async (
    id: string,
    input: { notes?: string | null; status?: OrderStatus },
  ) => {
    const response = await apiRequest<{ order: Order }>(
      `/orders/${encodeURIComponent(id)}`,
      { method: "PATCH", body: JSON.stringify(input) },
    );
    return response.order;
  },
  createDelivery: async (orderId: string, courierId: string) => {
    const response = await apiRequest<{ delivery: Delivery }>(
      `/orders/${encodeURIComponent(orderId)}/delivery`,
      { method: "POST", body: JSON.stringify({ courierId }) },
    );
    return response.delivery;
  },
};

export const deliveriesService = {
  list: async () => {
    const response = await apiRequest<{ deliveries: Delivery[] }>(
      "/deliveries",
    );
    if (!Array.isArray(response?.deliveries)) {
      throw new Error("A lista de entregas não corresponde ao contrato.");
    }
    return response.deliveries;
  },
  updateStatus: async (
    id: string,
    status: DeliveryStatus,
    failureNote?: string,
  ) => {
    const response = await apiRequest<{ delivery: Delivery }>(
      `/deliveries/${encodeURIComponent(id)}`,
      {
        method: "PATCH",
        body: JSON.stringify({
          status,
          ...(status === "FAILED" && failureNote ? { failureNote } : {}),
        }),
      },
    );
    return response.delivery;
  },
};

export const trackingService = {
  get: async (trackingCode: string) => {
    const response = await apiRequest<{ tracking: Tracking }>(
      `/public/tracking/${encodeURIComponent(trackingCode)}`,
      { requiresAuth: false },
    );
    return response.tracking;
  },
};
