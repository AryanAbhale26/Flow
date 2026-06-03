import { redirect } from "next/navigation";

import { syncCurrentUser } from "@/lib/sync-current-user";

export default async function AuthSyncPage() {
  const user = await syncCurrentUser();

  if (!user) {
    redirect("/sign-in");
  }

  redirect("/");
}
