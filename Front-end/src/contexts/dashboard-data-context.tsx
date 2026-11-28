import {
  initialDeliveries,
  type Delivery,
  type DeliveryStatus,
} from "@/src/components/delivery-table/types";
import {
  initialLots,
  type Lot,
} from "@/src/components/secretary-lots-table/types";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import { useAuth } from "@/src/contexts/auth-context";
import { getErrorMessage } from "@/src/services/api/api-error";
import {
  toApiDeliveryStatus,
  toDashboardDelivery,
} from "@/src/services/api/delivery-adapter";
import { DATA_MODE } from "@/src/services/api/config";
import { deliveriesService } from "@/src/services/api/resources-service";

type DashboardData = {
  deliveries: Delivery[];
  deliveriesLoading: boolean;
  deliveriesError: string | null;
  refreshDeliveries: () => Promise<void>;
  changeDeliveryStatus: (
    id: string,
    status: DeliveryStatus,
    note?: string,
  ) => Promise<void>;
  lots: Lot[];
  setLots: Dispatch<SetStateAction<Lot[]>>;
  dataMode: "demo" | "api";
};

const DashboardDataContext = createContext<DashboardData | null>(null);

export function DashboardDataProvider({ children }: { children: ReactNode }) {
  const { user, isRestoringSession } = useAuth();
  const [deliveryState, setDeliveryState] = useState<{
    ownerId: string | null;
    items: Delivery[];
  }>({
    ownerId: null,
    items: DATA_MODE === "demo" ? initialDeliveries : [],
  });
  const deliveries = useMemo(
    () =>
      DATA_MODE === "demo" || deliveryState.ownerId === user?.id
        ? deliveryState.items
        : [],
    [deliveryState, user?.id],
  );
  const [deliveryRequest, setDeliveryRequest] = useState<{
    ownerId: string | null;
    loading: boolean;
    error: string | null;
  }>({ ownerId: null, loading: false, error: null });
  const deliveriesLoading =
    DATA_MODE === "api" &&
    !!user &&
    (deliveryRequest.ownerId !== user.id || deliveryRequest.loading);
  const deliveriesError =
    DATA_MODE === "api" && deliveryRequest.ownerId === user?.id
      ? deliveryRequest.error
      : null;
  const [lots, setLots] = useState<Lot[]>(
    DATA_MODE === "demo" ? initialLots : [],
  );

  const requestDeliveries = useCallback(() => deliveriesService.list(), []);
  const storeDeliveries = useCallback(
    (apiDeliveries: Awaited<ReturnType<typeof deliveriesService.list>>) => {
      if (!user) return;
      setDeliveryState({
        ownerId: user.id,
        items: apiDeliveries.map(toDashboardDelivery),
      });
      setDeliveryRequest({ ownerId: user.id, loading: false, error: null });
    },
    [user],
  );
  const storeDeliveryError = useCallback(
    (error: unknown) => {
      if (!user) return;
      setDeliveryRequest({
        ownerId: user.id,
        loading: false,
        error: getErrorMessage(error),
      });
    },
    [user],
  );

  const refreshDeliveries = useCallback(async () => {
    if (DATA_MODE !== "api" || !user) return;

    setDeliveryRequest({ ownerId: user.id, loading: true, error: null });
    try {
      storeDeliveries(await requestDeliveries());
    } catch (error) {
      storeDeliveryError(error);
    }
  }, [requestDeliveries, storeDeliveries, storeDeliveryError, user]);

  useEffect(() => {
    if (DATA_MODE !== "api" || isRestoringSession || !user) return;

    let active = true;
    requestDeliveries()
      .then((apiDeliveries) => {
        if (active) storeDeliveries(apiDeliveries);
      })
      .catch((error: unknown) => {
        if (active) storeDeliveryError(error);
      });

    return () => {
      active = false;
    };
  }, [
    isRestoringSession,
    requestDeliveries,
    storeDeliveries,
    storeDeliveryError,
    user,
  ]);

  const changeDeliveryStatus = useCallback(
    async (id: string, status: DeliveryStatus, note?: string) => {
      if (DATA_MODE === "api") {
        if (!user) {
          throw new Error("É necessário autenticar antes de alterar entregas.");
        }

        try {
          const updatedDelivery = await deliveriesService.updateStatus(
            id,
            toApiDeliveryStatus(status),
            note,
          );
          setDeliveryState((current) => ({
            ownerId: user.id,
            items: current.items.map((delivery) =>
              delivery.id === id
                ? {
                    ...delivery,
                    status: toDashboardDelivery(updatedDelivery).status,
                  }
                : delivery,
            ),
          }));
          setDeliveryRequest({
            ownerId: user.id,
            loading: false,
            error: null,
          });
        } catch (error) {
          setDeliveryRequest({
            ownerId: user.id,
            loading: false,
            error: getErrorMessage(error),
          });
          throw error;
        }
      }

      if (DATA_MODE === "demo") {
        setDeliveryState((current) => ({
          ownerId: current.ownerId,
          items: current.items.map((delivery) =>
            delivery.id === id ? { ...delivery, status } : delivery,
          ),
        }));
      }
    },
    [user],
  );

  const value = useMemo(
    () => ({
      deliveries,
      deliveriesLoading,
      deliveriesError,
      refreshDeliveries,
      changeDeliveryStatus,
      lots,
      setLots,
      dataMode: DATA_MODE,
    }),
    [
      deliveries,
      deliveriesLoading,
      deliveriesError,
      refreshDeliveries,
      changeDeliveryStatus,
      lots,
    ],
  );

  return (
    <DashboardDataContext.Provider value={value}>
      {children}
    </DashboardDataContext.Provider>
  );
}

export function useDashboardData() {
  const context = useContext(DashboardDataContext);
  if (!context) {
    throw new Error(
      "useDashboardData must be used within DashboardDataProvider.",
    );
  }
  return context;
}
