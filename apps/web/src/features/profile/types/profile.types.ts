export type ProfileRelationship =
  | "self"
  | "friend"
  | "incoming-request"
  | "outgoing-request"
  | "none";

export interface PublicProfile {
  id: string;
  username: string;
  displayName: string | null;
  avatarUrl: string | null;
  bio: string | null;
  createdAt: string;
  relationship: ProfileRelationship;
}

export interface ProfileResponse {
  success: boolean;
  data: {
    user: PublicProfile;
  };
}
