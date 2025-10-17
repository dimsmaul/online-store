import auth from "@/config/api/auth";
import { useAuthStore } from "@/features/auth/hooks/useAuthStore";
import { useQuery } from "@tanstack/react-query";

export const fetchCountCart = async () => {
  const { data } = await auth.put(`/cart-items`);
  return data.data;
};

export const useCartCount = () => {
  const { users } = useAuthStore();
  const { data, isLoading } = useQuery({
    queryKey: ["cartCount"],
    queryFn: () => fetchCountCart(),
    refetchOnWindowFocus: false,
    enabled: !!users.token && users.token !== "",
    refetchOnMount: false,
    refetchOnReconnect: false,
  });

  return {
    data,
    isLoading,
  };
};
