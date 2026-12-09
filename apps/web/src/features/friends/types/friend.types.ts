export type FriendStatus = "online" | "idle" | "dnd" | "offline";

export interface Friend {
  id: string;
  username: string;
  displayName: string | null;
  avatarUrl: string | null;
  status: FriendStatus;
}

export interface FriendsResponse {
  success: boolean;
  data: {
    friends: Friend[];
  };
}
