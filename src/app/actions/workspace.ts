"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function createWorkspace(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  if (!name || name.length > 80) redirect("/dashboard?error=workspace-name");

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { error } = await supabase.rpc("create_workspace", { workspace_name: name });
  if (error) redirect("/dashboard?error=workspace-create");

  revalidatePath("/dashboard");
  redirect("/dashboard");
}
