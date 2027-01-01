import { IBM_Plex_Sans } from "next/font/google";
import type { ReactNode } from "react";
import "../../../site-theme/docs.css";

const docsSans = IBM_Plex_Sans({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-docs",
  display: "swap",
});

export default function DocsLayout({ children }: { children: ReactNode }) {
  return <div className={`${docsSans.variable} docs-root`}>{children}</div>;
}
