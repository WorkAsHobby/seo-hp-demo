"use client";

import { useEffect, useRef } from "react";

interface TurnstileApi {
  render: (
    el: HTMLElement,
    options: { sitekey: string; callback: (token: string) => void; "expired-callback"?: () => void },
  ) => string;
}

const SITE_KEY = (process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "").trim();
const SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

/**
 * Cloudflare Turnstile（スパム対策）。NEXT_PUBLIC_TURNSTILE_SITE_KEY が未設定、
 * またはデモモードでは何も描画しない。トークンは hidden input（name="cf-turnstile-response"）へ入り、
 * `submitFormPayload` が送信時に読み取る。
 */
export function TurnstileWidget() {
  const hostRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const enabled = SITE_KEY !== "" && process.env.NEXT_PUBLIC_SITE_MODE === "production";

  useEffect(() => {
    if (!enabled) return;
    const host = hostRef.current;
    if (!host) return;
    let cancelled = false;

    const renderWidget = () => {
      const api = (window as unknown as { turnstile?: TurnstileApi }).turnstile;
      if (cancelled || !api || host.childElementCount > 0) return;
      api.render(host, {
        sitekey: SITE_KEY,
        callback: (token) => {
          if (inputRef.current) inputRef.current.value = token;
        },
        "expired-callback": () => {
          if (inputRef.current) inputRef.current.value = "";
        },
      });
    };

    let script = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT_SRC}"]`);
    if (!script) {
      script = document.createElement("script");
      script.src = SCRIPT_SRC;
      script.async = true;
      document.head.appendChild(script);
    }
    if ((window as unknown as { turnstile?: TurnstileApi }).turnstile) {
      renderWidget();
    } else {
      script.addEventListener("load", renderWidget);
    }
    return () => {
      cancelled = true;
      script?.removeEventListener("load", renderWidget);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div>
      <div ref={hostRef} data-testid="turnstile-widget" />
      <input ref={inputRef} type="hidden" name="cf-turnstile-response" defaultValue="" />
    </div>
  );
}
