export interface SidebarUser {
  id?: string;
  name?: string;
  fullName?: string;
  ownerName?: string;
  email?: string;
  avatarUrl?: string;
  role?: string;
  tenantName?: string;
}

export type SidebarView = "chat" | "settings";
