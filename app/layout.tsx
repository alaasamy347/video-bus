import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shield",
  description: "Shield",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
