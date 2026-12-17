import type { ReactNode } from "react";
import { RenewalShell } from "@/components/renewal/renewal-shell";
import type { JsonLdObject } from "@/lib/blueprint/json-ld";
import { BlueprintFooter } from "./blueprint-footer";
import { BlueprintHeader } from "./blueprint-header";
import { JsonLdScript } from "./json-ld-script";
import styles from "./blueprint.module.css";

export function BlueprintShell({
  children,
  jsonLd,
  minimalChrome = false,
  minimalNote,
  isSalesForm = false,
}: {
  readonly children: ReactNode;
  readonly jsonLd?: JsonLdObject | readonly JsonLdObject[];
  readonly minimalChrome?: boolean;
  readonly minimalNote?: string;
  readonly isSalesForm?: boolean;
}) {
  return (
    <RenewalShell>
      {jsonLd && <JsonLdScript data={jsonLd} />}
      <div className={styles.site} id="top">
        <a href="#main-content" className={styles.skipLink}>
          本文へ移動
        </a>
        <BlueprintHeader minimal={minimalChrome} minimalNote={minimalNote} />
        <main id="main-content">{children}</main>
        <BlueprintFooter minimal={minimalChrome} isSalesForm={isSalesForm} />
      </div>
    </RenewalShell>
  );
}
