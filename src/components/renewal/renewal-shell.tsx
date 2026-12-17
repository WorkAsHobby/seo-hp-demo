import type { ReactNode } from "react";
import { renewalFont } from "@/lib/renewal-font";
import { RenewalProvider } from "./renewal-provider";

export function RenewalShell({ children }: { readonly children: ReactNode }) {
  return <div className={renewalFont.variable}><RenewalProvider>{children}</RenewalProvider></div>;
}
