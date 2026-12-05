import { createSupabaseServerClient } from "@/lib/supabase/server";

export type AppRole =
  | "super_admin"
  | "content_admin"
  | "commerce_manager"
  | "learning_admin"
  | "instructor"
  | "customer_support"
  | "customer";

export async function getCurrentUserAndRoles() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return { supabase: null, user: null, roles: [] as AppRole[] };

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { supabase, user: null, roles: [] as AppRole[] };

  const { data } = await supabase.from("user_roles").select("role").eq("user_id", user.id);
  return { supabase, user, roles: (data ?? []).map((item) => item.role as AppRole) };
}

export async function requireStaff(allowed?: AppRole[]) {
  const result = await getCurrentUserAndRoles();
  const staffRoles: AppRole[] = ["super_admin","content_admin","commerce_manager","learning_admin","instructor","customer_support"];
  const permitted = allowed ?? staffRoles;
  if (!result.user || !result.roles.some((role) => permitted.includes(role))) return null;
  return result;
}
