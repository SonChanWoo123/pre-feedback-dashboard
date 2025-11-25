import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "피드백 관리자 대시보드",
  description: "피드백 관리 및 모니터링을 위한 관리자 대시보드",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}

