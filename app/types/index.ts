import type { ReactNode } from "react";

export type Msg = {
  role: "user" | "assistant";
  text: string;
};

export type AppNavItem = {
  name: string;
  href: string;
  icon: ReactNode;
};

export type SuggestionChip = {
  label: string;
  iconColor?: string;
  icon: ReactNode;
};

//SIDEBAR HEADER
export interface Business {
  id: string;
  name: string;
}