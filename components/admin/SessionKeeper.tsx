"use client";

import { createBrowserClient } from "@supabase/ssr";
import { useEffect } from "react";

// Keeps the admin session fresh in the browser so sign-ins last, without server middleware.
export default function SessionKeeper() {
  useEffect(() => {
    const supabase = createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_KEY!);
    supabase.auth.getSession();
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") window.location.href = "/admin/login";
    });
    return () => data.subscription.unsubscribe();
  }, []);
  return null;
}
