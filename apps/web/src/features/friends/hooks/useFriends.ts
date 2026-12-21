import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { friendService } from "../services/friendService";

export function useFriends() {
  return useQuery({
    queryKey: ["friends"],
    queryFn: friendService.getFriends,
  });
}

export function useSendFriendRequest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: friendService.sendFriendRequest,

    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ["profile"],
      });
    },
  });
}
