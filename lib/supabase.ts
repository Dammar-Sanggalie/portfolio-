import { createClient } from "@supabase/supabase-js";

const supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL || "").trim();
const supabaseAnonKey = (
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  ""
).trim();

const isPlaceholder = (value: string) =>
  value.includes("YOUR-PROJECT") ||
  value.includes("YOUR-ANON") ||
  value.includes("your-project") ||
  value.includes("your-anon");

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    supabaseUrl.startsWith("https://") &&
    supabaseUrl.includes(".supabase.co") &&
    !isPlaceholder(supabaseUrl) &&
    !isPlaceholder(supabaseAnonKey)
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

export type ContactErrorCode = "NOT_CONFIGURED" | "DB_ERROR" | "NETWORK_ERROR";

export type ContactSubmitResult =
  | { success: true }
  | { success: false; error: string; code: ContactErrorCode };

export async function submitContactMessage(
  payload: ContactMessagePayload
): Promise<ContactSubmitResult> {
  if (!supabase) {
    return {
      success: false,
      code: "NOT_CONFIGURED",
      error:
        'Form belum terhubung ke database. Gunakan tombol "Kirim via Aplikasi Email" di bawah agar pesan Anda tidak hilang.',
    };
  }

  try {
    // Tanpa .select(): policy RLS hanya mengizinkan INSERT untuk anon,
    // sehingga pengembalian baris (RETURNING) akan ditolak.
    const { error } = await supabase.from("contact_messages").insert([
      {
        name: payload.name,
        email: payload.email,
        subject: payload.subject || "General Inquiry",
        message: payload.message,
      },
    ]);

    if (error) {
      console.warn("Supabase insert error:", error.message);
      return { success: false, code: "DB_ERROR", error: error.message };
    }

    return { success: true };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.warn("Supabase network error:", message);
    return { success: false, code: "NETWORK_ERROR", error: message };
  }
}

export async function notifyContactByEmail(
  payload: ContactMessagePayload
): Promise<boolean> {
  try {
    const response = await fetch("/api/notify-contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      console.warn(
        "[contact] Notifikasi email tidak terkirim:",
        response.status
      );
      return false;
    }

    return true;
  } catch (error) {
    console.warn("[contact] Notifikasi email gagal:", error);
    return false;
  }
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
