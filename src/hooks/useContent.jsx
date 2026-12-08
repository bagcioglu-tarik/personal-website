import { useQuery } from "@tanstack/react-query";
import contentData from "@/data";
import { API } from "@/lib/axiosInstance";

export default function useContent() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["contents"],
    queryFn: () => API.post("/workintech", contentData).then((res) => res.data),
    staleTime: 1000 * 60 * 5,
  });
  return { data, isLoading, error };
}
