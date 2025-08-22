import { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background islamic-pattern flex">
      <Sidebar />

      <div className="flex-1 flex flex-col md:ml-34">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-6">{children}</main>
      </div>
    </div>
  );
}