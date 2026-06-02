import type { PropsWithChildren } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

export default function MainLayout({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen bg-white font-canela">
      <Sidebar />

      <div className="ml-64 flex flex-col">
        <Header />
        <main className="mt-24 p-10">{children}</main>
      </div>
    </div>
  );
}