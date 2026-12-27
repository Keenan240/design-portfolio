import type { ReactNode } from "react";
import MobileContactMenu from "@/components/MobileContactMenu";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <MobileContactMenu />
    </>
  );
}
