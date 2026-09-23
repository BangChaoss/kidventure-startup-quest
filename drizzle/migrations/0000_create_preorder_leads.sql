CREATE TABLE public.preorder_leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  quantity integer NOT NULL DEFAULT 1 CHECK (quantity >= 1 AND quantity <= 20),
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT INSERT ON public.preorder_leads TO anon;
GRANT ALL ON public.preorder_leads TO service_role;

ALTER TABLE public.preorder_leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a preorder"
  ON public.preorder_leads
  FOR INSERT
  TO anon
  WITH CHECK (true);