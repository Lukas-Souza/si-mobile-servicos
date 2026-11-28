import { apiRequest } from "./api-client";
import type {
  ApiUser,
  CreateDeliveryInput,
  CreateOrderInput,
  CreateUserInput,
  Customer,
  CustomerInput,
  Delivery,
  DeliveryStatus,
  Order,
  Product,
  ProductInput,
  OrderStatus,
  StatusHistory,
  UpdateUserInput,
} from "./types";

function createCrudService<Entity, CreateInput, UpdateInput>(resource: string) {
  return {
    list: () => apiRequest<Entity[]>(`/${resource}`),
    get: (id: string) =>
      apiRequest<Entity>(`/${resource}/${encodeURIComponent(id)}`),
    create: (input: CreateInput) =>
      apiRequest<Entity>(`/${resource}`, {
        method: "POST",
        body: JSON.stringify(input),
      }),
    update: (id: string, input: UpdateInput) =>
      apiRequest<Entity>(`/${resource}/${encodeURIComponent(id)}`, {
        method: "PATCH",
        body: JSON.stringify(input),
      }),
  };
}

export const usersService = createCrudService<
  ApiUser,
  CreateUserInput,
  UpdateUserInput
>("users");

export const customersService = createCrudService<
  Customer,
  CustomerInput,
  Partial<CustomerInput>
>("customers");

export const productsService = createCrudService<
  Product,
  ProductInput,
  Partial<ProductInput>
>("products");

export const ordersService = {
  ...createCrudService<Order, CreateOrderInput, Partial<CreateOrderInput>>(
    "orders",
  ),
  updateStatus: (id: string, status: OrderStatus, note?: string) =>
    apiRequest<void>(`/orders/${encodeURIComponent(id)}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status, ...(note ? { note } : {}) }),
    }),
  statusHistory: (orderId: string) =>
    apiRequest<StatusHistory[]>(
      `/orders/${encodeURIComponent(orderId)}/status-history`,
    ),
};

export const deliveriesService = {
  ...createCrudService<
    Delivery,
    CreateDeliveryInput,
    Partial<Pick<Delivery, "courierId">>
  >("deliveries"),
  updateStatus: (id: string, status: DeliveryStatus, note?: string) =>
    apiRequest<void>(`/deliveries/${encodeURIComponent(id)}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status, ...(note ? { note } : {}) }),
    }),
};
