-- ==========================================================
-- SUPABASE POSTGRESQL SCHEMA — DAMMAR SANGGALIE'S PORTFOLIO
-- Langkah: Supabase Dashboard → SQL Editor → New query → paste → Run
-- Skrip ini idempoten: aman dijalankan ulang kapan pun.
-- ==========================================================

-- 1. Contact Messages Table
CREATE TABLE IF NOT EXISTS public.contact_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT DEFAULT 'General Inquiry',
    message TEXT NOT NULL,
    status TEXT DEFAULT 'unread' CHECK (status IN ('unread', 'read', 'archived')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS for contact messages
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Allow anonymous visitors to submit contact messages (insert-only, tanpa baca)
DROP POLICY IF EXISTS "Allow public insert to contact_messages" ON public.contact_messages;
CREATE POLICY "Allow public insert to contact_messages"
    ON public.contact_messages
    FOR INSERT
    TO anon
    WITH CHECK (true);

-- Only authenticated admins can read messages (anon tetap tidak bisa membaca)
DROP POLICY IF EXISTS "Allow authenticated users to read contact_messages" ON public.contact_messages;
CREATE POLICY "Allow authenticated users to read contact_messages"
    ON public.contact_messages
    FOR SELECT
    TO authenticated
    USING (true);

-- Index untuk penyortiran pesan terbaru di Table Editor
CREATE INDEX IF NOT EXISTS contact_messages_created_at_idx
    ON public.contact_messages (created_at DESC);


-- 2. Project Likes & Engagement Table
CREATE TABLE IF NOT EXISTS public.project_reactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id TEXT UNIQUE NOT NULL,
    likes_count INTEGER DEFAULT 0,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS for project reactions
ALTER TABLE public.project_reactions ENABLE ROW LEVEL SECURITY;

-- Allow public read of project reactions
DROP POLICY IF EXISTS "Allow public read of project_reactions" ON public.project_reactions;
CREATE POLICY "Allow public read of project_reactions"
    ON public.project_reactions
    FOR SELECT
    TO anon
    USING (true);

-- Stored procedure to atomically increment project likes
CREATE OR REPLACE FUNCTION increment_project_like(target_project_id TEXT)
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    new_count INTEGER;
BEGIN
    INSERT INTO public.project_reactions (project_id, likes_count, updated_at)
    VALUES (target_project_id, 1, timezone('utc'::text, now()))
    ON CONFLICT (project_id)
    DO UPDATE SET 
        likes_count = public.project_reactions.likes_count + 1,
        updated_at = timezone('utc'::text, now())
    RETURNING likes_count INTO new_count;

    RETURN new_count;
END;
$$;


-- 3. PartyRock Prompt Sandbox Logs (Optional Visitor Prompts)
CREATE TABLE IF NOT EXISTS public.partyrock_prompts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    prompt_query TEXT NOT NULL,
    generated_response TEXT,
    visitor_ip TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.partyrock_prompts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public insert to partyrock_prompts" ON public.partyrock_prompts;
CREATE POLICY "Allow public insert to partyrock_prompts"
    ON public.partyrock_prompts
    FOR INSERT
    TO anon
    WITH CHECK (true);
