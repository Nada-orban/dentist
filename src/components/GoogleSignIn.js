// "Sign in with Google" button. Hidden until NEXT_PUBLIC_GOOGLE_CLIENT_ID is set on the website host.
import React, { useEffect, useRef } from "react";
import Script from "next/script";
import { useT } from "../i18n";

const CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

export default function GoogleSignIn({ onCredential }) {
  const { t, locale } = useT();
  const box = useRef(null);
  // Google keeps the first callback it is given, so always call the newest one.
  const callback = useRef(onCredential);
  callback.current = onCredential;

  const draw = () => {
    const google = window.google?.accounts?.id;
    if (!google || !box.current) return;
    google.initialize({ client_id: CLIENT_ID, callback: (res) => callback.current(res.credential) });
    box.current.innerHTML = "";
    google.renderButton(box.current, {
      theme: "outline",
      size: "large",
      shape: "pill",
      text: "continue_with",
      width: Math.min(box.current.offsetWidth, 400),
      locale,
    });
  };

  // Redraw when the visitor switches language.
  useEffect(draw, [locale]);

  if (!CLIENT_ID) return null;
  return (
    <div className="mt-4">
      <Script src="https://accounts.google.com/gsi/client" onReady={draw} />
      <div className="mb-3 flex items-center gap-3 text-xs text-main-color/60">
        <span className="h-px flex-1 bg-main-color/15" />
        {t("auth.signIn.or")}
        <span className="h-px flex-1 bg-main-color/15" />
      </div>
      <div ref={box} className="flex min-h-[44px] justify-center" />
    </div>
  );
}
