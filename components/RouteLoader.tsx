"use client";

import { usePathname } from "next/navigation";

const getRouteName = (path: string) => {
  if (path === "/") return "Home";
  if (path.startsWith("/companions")) return "Companions";
  if (path.startsWith("/my-journey")) return "My Journey";
  if (path.startsWith("/subscription")) return "Subscription";
  return "Loading";
};

const RouteLoader = () => {
  const pathname = usePathname();
  const routeName = getRouteName(pathname);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-4">
        <div className="loader" />
        <p className="text-lg font-semibold">{routeName}</p>
      </div>
    </div>
  );
};

export default RouteLoader;