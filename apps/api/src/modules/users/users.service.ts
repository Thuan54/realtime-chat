import { AppError } from "../../shared/errors/app-error.js";

import { usersRepository } from "./users.repository.js";

export const usersService = {
  async getPublicProfile(
    currentUserId: string,
    targetUserId: string,
  ) {
    const profile = await usersRepository.findPublicProfile(
      currentUserId,
      targetUserId,
    );

    if (!profile) {
      throw new AppError("User not found", 404);
    }

    return profile;
  },
};
