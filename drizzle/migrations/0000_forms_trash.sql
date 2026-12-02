ALTER TABLE public.forms ADD COLUMN IF NOT EXISTS deleted_at timestamptz;
CREATE INDEX IF NOT EXISTS forms_user_deleted_idx ON public.forms (user_id, deleted_at);
DROP POLICY IF EXISTS "Anyone can view published forms" ON public.forms;
CREATE POLICY "Anyone can view published forms" ON public.forms FOR SELECT USING (is_published = true AND deleted_at IS NULL);