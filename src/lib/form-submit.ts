export type FormChannel = "contact" | "sales" | "download" | "sidebar";
export type FormKind = "contact" | "sales" | "download";

export interface FormSubmitResult {
  readonly ok: boolean;
  readonly mode: "demo" | "production";
  readonly errorMessage?: string;
  /** 資料DLのみ：サーバーが発行した期限付きダウンロードURL（R2 配信時） */
  readonly downloadUrl?: string;
}

export function readTurnstileToken(): string {
  if (typeof document === "undefined") return "";
  const input = document.querySelector<HTMLInputElement>('input[name="cf-turnstile-response"]');
  return input?.value ?? "";
}

export function resetTurnstile(): void {
  if (typeof window === "undefined") return;
  const input = document.querySelector<HTMLInputElement>('input[name="cf-turnstile-response"]');
  if (input) input.value = "";
  (window as unknown as { turnstile?: { reset: () => void } }).turnstile?.reset();
}

export function isClientProductionMode(): boolean {
  return process.env.NEXT_PUBLIC_SITE_MODE === "production";
}

function resolveKind(channel: FormChannel): FormKind {
  if (channel === "sales") return "sales";
  if (channel === "download") return "download";
  return "contact";
}

function resolveEndpoint(channel: FormChannel): string {
  switch (channel) {
    case "contact":
      return (process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? "").trim();
    case "sales":
      return (process.env.NEXT_PUBLIC_SALES_ENDPOINT ?? "").trim();
    case "download":
      return (process.env.NEXT_PUBLIC_DOWNLOAD_ENDPOINT ?? "").trim();
    case "sidebar":
      return (
        (process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? "").trim() ||
        (process.env.NEXT_PUBLIC_DOWNLOAD_ENDPOINT ?? "").trim()
      );
  }
}

export async function submitFormPayload(
  channel: FormChannel,
  payload: Record<string, unknown>,
): Promise<FormSubmitResult> {
  if (!isClientProductionMode()) {
    return { ok: true, mode: "demo" };
  }

  const endpoint = resolveEndpoint(channel);
  if (!endpoint) {
    return {
      ok: false,
      mode: "production",
      errorMessage:
        "送信先エンドポイントが設定されていません。恐れ入りますがしばらく時間を置いてから再度お試しください。",
    };
  }

  const sourcePage =
    typeof window !== "undefined" ? window.location.pathname : "";

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        kind: resolveKind(channel),
        channel,
        source_page: sourcePage,
        submitted_at: new Date().toISOString(),
        turnstile_token: readTurnstileToken(),
        ...payload,
      }),
    });

    if (!res.ok) {
      resetTurnstile();
      let serverError = "";
      try {
        const body = (await res.json()) as { error?: string; message?: string };
        serverError = body.error || body.message || "";
      } catch {
        // ignore non-JSON body
      }
      return {
        ok: false,
        mode: "production",
        errorMessage:
          serverError ||
          `送信処理中にエラーが発生しました（ステータス: ${res.status}）。内容をご確認のうえ再度お試しください。`,
      };
    }

    let downloadUrl: string | undefined;
    try {
      const body = (await res.json()) as { download_url?: unknown };
      if (typeof body.download_url === "string" && body.download_url.startsWith("/")) {
        downloadUrl = body.download_url;
      }
    } catch {
      // 本文なし・非JSONでも受付成功として扱う
    }
    return { ok: true, mode: "production", ...(downloadUrl ? { downloadUrl } : {}) };
  } catch {
    return {
      ok: false,
      mode: "production",
      errorMessage:
        "通信エラーにより送信できませんでした。ネットワーク状況をご確認のうえ再度送信してください。",
    };
  }
}
