import { api } from "../../../lib/axios";

import type {
  ProfileResponse,
  PublicProfile,
} from "../types/profile.types";

export const profileService = {
  async getProfile(userId: string): Promise<PublicProfile> {
    const response = await api.get<ProfileResponse>(
      `/users/${userId}`,
    );

    return response.data.data.user;
  },
};
