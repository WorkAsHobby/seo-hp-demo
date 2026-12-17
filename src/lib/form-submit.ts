export type FormChannel = "contact" | "sales" | "download" | "sidebar";

export interface FormSubmitResult {
  readonly ok: boolean;
  readonly mode: "demo" | "production";
  readonly errorMessage?: string;
}

export function isClientProductionMode(): boolean {
  return process.env.NEXT_PUBLIC_SITE_MODE === "production";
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
        (process.env.NEXT_PUBLIC_DOWNLOAD_ENDPOINT ?? "").trim() ||
        (process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? "").trim()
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

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        channel,
        submitted_at: new Date().toISOString(),
        ...payload,
      }),
    });

    if (!res.ok) {
      return {
        ok: false,
        mode: "production",
        errorMessage: `送信処理中にエラーが発生しました（ステータス: ${res.status}）。内容をご確認のうえ再度お試しください。`,
      };
    }

    return { ok: true, mode: "production" };
  } catch {
    return {
      ok: false,
      mode: "production",
      errorMessage:
        "通信エラーにより送信できませんでした。ネットワーク状況をご確認のうえ再度送信してください。",
    };
  }
}
