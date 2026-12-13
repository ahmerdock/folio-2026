import { ReactNode } from "react";

export interface IPolicySectionProps {
  id?: string;
  number: number;
  title: string;
  children: ReactNode;
}
