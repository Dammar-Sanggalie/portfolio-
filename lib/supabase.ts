import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    supabaseUrl.startsWith("https://") &&
    supabaseAnonKey !== "your-anon-key"
);

// Graceful fallback client: works without crashing even if env vars are not set
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export interface ContactMessagePayload {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

export async function submitContactMessage(payload: ContactMessagePayload) {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("contact_messages")
        .insert([
          {
            name: payload.name,
            email: payload.email,
            subject: payload.subject || "General Inquiry",
            message: payload.message,
            created_at: new Date().toISOString(),
          },
        ])
        .select();

      if (error) {
        console.warn("Supabase insert error:", error.message);
        return { success: false, error: error.message };
      }
      return { success: true, data };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Unknown error";
      console.warn("Supabase network error:", message);
      return { success: false, error: message };
    }
  }

  // Local fallback simulation (works offline / demo)
  if (typeof window !== "undefined") {
    try {
      const existing = JSON.parse(
        localStorage.getItem("dammar_contact_messages") || "[]"
      );
      existing.push({
        ...payload,
        id: "local_" + Date.now(),
        created_at: new Date().toISOString(),
      });
      localStorage.setItem(
        "dammar_contact_messages",
        JSON.stringify(existing)
      );
    } catch {
      // Ignore storage errors
    }
  }

  return { success: true, isLocalFallback: true };
}

export async function toggleProjectLike(projectId: string): Promise<number> {
  const storageKey = `dammar_likes_${projectId}`;
  let count = 0;

  if (typeof window !== "undefined") {
    const stored = localStorage.getItem(storageKey);
    count = stored ? parseInt(stored, 10) + 1 : 1;
    localStorage.setItem(storageKey, count.toString());
  }

  if (supabase) {
    try {
      const { data } = await supabase.rpc("increment_project_like", {
        target_project_id: projectId,
      });
      if (typeof data === "number") {
        count = data;
      }
    } catch {
      // Fail silently to local state
    }
  }

  return count;
}
