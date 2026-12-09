import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { conversationService } from "../services/conversationService";

export function useConversations() {
  return useQuery({
    queryKey: ["conversations"],
    queryFn: conversationService.getConversations,
  });
}

export function useCreateConversation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: conversationService.createConversation,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["conversations"],
      });
    },
  });
}
