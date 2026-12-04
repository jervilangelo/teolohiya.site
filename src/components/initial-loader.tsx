"use client";

import { useEffect } from "react";

const bootstrap = `(() => {
  try {
    if (sessionStorage.getItem("teolohiya.initial-visit")) return;
    sessionStorage.setItem("teolohiya.initial-visit", "1");
    const root = document.documentElement;
    root.setAttribute("data-initial-loading", "");
    setTimeout(() => root.removeAttribute("data-initial-loading"), 2500);
  } catch {}
})();`;

export function InitialLoaderBootstrap() {
  return <script dangerouslySetInnerHTML={{ __html: bootstrap }} />;
}

export function InitialLoader({ logo }: { logo: string }) {
  useEffect(() => {
    document.documentElement.removeAttribute("data-initial-loading");
  }, []);

  return (
    <div className="initial-loader" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={logo} alt="" width={160} height={146} fetchPriority="high" />
    </div>
  );
}
