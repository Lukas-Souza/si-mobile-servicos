export type UserRole = "ATTENDANT" | "COURIER";

export type ApiUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  active: boolean;
};

export type CreateUserInput = {
  name: string;
  email: string;
  password: string;
  role: UserRole;
};

export type UpdateUserInput = Partial<
  Pick<ApiUser, "name" | "email" | "role" | "active">
> & {
  password?: string;
};

export type Customer = {
  id: string;
  name: string;
  phone: string;
  street: string;
  number: string;
  complement: string | null;
  neighborhood: string;
  city: string;
  reference: string | null;
};

export type CustomerInput = Omit<Customer, "id">;

export type Product = {
  id: string;
  name: string;
  description: string | null;
  price: string;
  active: boolean;
};

export type ProductInput = Omit<Product, "id">;

export type OrderStatus =
  | "RECEIVED"
  | "PREPARING"
  | "READY"
  | "IN_DELIVERY"
  | "COMPLETED"
  | "CANCELLED";

export type OrderItem = {
  id: string;
  orderId: string;
  productId: string;
  quantity: number;
  unitPrice: string;
  subtotal: string;
};

export type Order = {
  id: string;
  customerId: string;
  createdById: string;
  status: OrderStatus;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
  items: OrderItem[];
  history: StatusHistory[];
  total: string;
};

export type CreateOrderInput = {
  customerId: string;
  notes?: string;
  items: {
    productId: string;
    quantity: number;
  }[];
};

export type DeliveryStatus =
  "ASSIGNED" | "OUT_FOR_DELIVERY" | "DELIVERED" | "FAILED";

export type AddressSnapshot = {
  street: string;
  number: string;
  complement: string | null;
  neighborhood: string;
  city: string;
  reference: string | null;
};

export type Delivery = {
  id: string;
  trackingCode: string;
  orderId: string;
  courierId: string;
  addressSnapshot: AddressSnapshot;
  status: DeliveryStatus;
  assignedAt: string;
  deliveredAt: string | null;
  failureNote: string | null;
  orderStatus: OrderStatus;
  history: StatusHistory[];
};

export type CreateDeliveryInput = {
  orderId: string;
  courierId: string;
};

export type StatusHistory = {
  id: string;
  orderId: string;
  deliveryId: string | null;
  changedById: string;
  orderStatus: OrderStatus | null;
  deliveryStatus: DeliveryStatus | null;
  note: string | null;
  changedAt: string;
};

export type Tracking = {
  trackingCode: string;
  status: DeliveryStatus;
  createdAt: string;
  deliveredAt: string | null;
  history: { status: DeliveryStatus; changedAt: string }[];
};
