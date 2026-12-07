import { useQuery } from "@tanstack/react-query";
import contentData from "@/data";
import axios from "axios";

export default function useContent() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["contents"],
    queryFn: () =>
      axios
        .post("https://reqres.in/api/workintech", contentData, {
          headers: {
            "x-api-key": import.meta.env.VITE_REQRES_API_KEY,
          },
        })
        .then((res) => res.data)
        .catch((error) => console.log(error)),
    staleTime: Infinity,
  });
  return { data, isLoading, error };
}
