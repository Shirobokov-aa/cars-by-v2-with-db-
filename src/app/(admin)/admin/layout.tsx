import { ReactNode } from "react";
import { redirect } from "next/navigation";
import { Sidebar } from "../components/(dashboard)/sidebar-com";
import  SessionProvider from "@/app/(admin)/providers/session-provider";
import { auth } from "@/lib/auth/auth";



export default async function AdminLayout({ children }: { children: ReactNode }) {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  return (
    <SessionProvider session={session}>
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 p-6">{children}</main>
    </div>
    </SessionProvider>
  );
}
