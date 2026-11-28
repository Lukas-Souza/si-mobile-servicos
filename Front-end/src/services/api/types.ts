export type UserRole = "ADMIN" | "ATTENDANT" | "COURIER";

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
  price: number;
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
  productId: string;
  quantity: number;
  unitPrice: number;
};

export type Order = {
  id: string;
  customerId: string;
  createdById: string;
  status: OrderStatus;
  notes: string | null;
  createdAt: string;
  items: OrderItem[];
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
  orderId: string;
  courierId: string | null;
  addressSnapshot: AddressSnapshot;
  status: DeliveryStatus;
  assignedAt: string;
  deliveredAt: string | null;
  courier?: Pick<ApiUser, "id" | "name"> | null;
};

export type CreateDeliveryInput = {
  orderId: string;
  courierId: string;
};

export type StatusHistory = {
  id: string;
  orderId: string;
  changedById: string;
  status: string;
  note: string | null;
  changedAt: string;
};
