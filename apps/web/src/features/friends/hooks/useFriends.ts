import { useQuery } from "@tanstack/react-query";

import { friendService } from "../services/friendService";

export function useFriends() {
  return useQuery({
    queryKey: ["friends"],
    queryFn: friendService.getFriends,
  });
}
