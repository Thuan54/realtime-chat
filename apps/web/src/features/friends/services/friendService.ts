import { api } from "../../../lib/axios";

import type {
  Friend,
  FriendsResponse,
} from "../types/friend.types";

export const friendService = {
  async getFriends(): Promise<Friend[]> {
    const response = await api.get<FriendsResponse>("/friends");

    return response.data.data.friends;
  },

  async sendFriendRequest(userId: string): Promise<void> {
    await api.post("/friends/requests", { userId });
  },
};
