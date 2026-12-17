"use client";

import type { ReactNode } from "react";
import { ProductionSiteContext } from "./site-mode";

export function RenewalProvider({ children }: { readonly children: ReactNode }) {
  return <ProductionSiteContext value={true}>{children}</ProductionSiteContext>;
}
