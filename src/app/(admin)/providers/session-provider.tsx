"use client";

import { SessionProvider as NextAuthSessionProvider } from "next-auth/react";
import React from "react";

// eslint-disable-next-line
export default function SessionProvider({ children, session }: { children: React.ReactNode; session: any }) {
  return <NextAuthSessionProvider session={session}>{children}</NextAuthSessionProvider>;
}

