import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "VeriTrace Forensics | Verification Plus Tracing", description: "Digital evidence verification, integrity checks and traceable forensic case management." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
