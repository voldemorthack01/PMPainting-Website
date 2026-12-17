import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin | PM Painting",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="bg-slate-50 min-h-screen">{children}</div>;
}
