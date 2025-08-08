import React from "react";

import { redirect } from "next/navigation";

import { LoginForm } from "@/app/login/(components)/login-form";
import { isAuthenticatedServer } from "@/lib/server/server-auth";

// Server Component - SSR for authentication check
export default async function LoginPage() {
  // Server-side authentication check for better UX and SEO
  const isAuthenticated = await isAuthenticatedServer();

  if (isAuthenticated) {
    // Server-side redirect if already authenticated
    redirect("/welcome");
  }

  return <LoginForm />;
}
