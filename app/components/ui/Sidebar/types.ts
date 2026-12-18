export interface SidebarUser {
  name?: string;
  fullName?: string;
  ownerName?: string;
  email?: string;
  avatarUrl?: string;
}

export type SidebarView = "chat" | "settings";
