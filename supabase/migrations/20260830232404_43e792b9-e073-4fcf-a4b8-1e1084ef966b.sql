CREATE TABLE public.corporate_orders (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  company_name text,
  contact_name text NOT NULL,
  contact_phone text NOT NULL,
  contact_email text,
  event_type text NOT NULL DEFAULT 'corporate',
  people_count integer NOT NULL DEFAULT 20,
  delivery_date date NOT NULL,
  delivery_time text NOT NULL,
  area text,
  address text,
  package_id text,
  items jsonb NOT NULL DEFAULT '[]'::jsonb,
  estimated_total numeric NOT NULL DEFAULT 0,
  notes text,
  status text NOT NULL DEFAULT 'new',
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.corporate_orders TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.corporate_orders TO authenticated;
GRANT ALL ON public.corporate_orders TO service_role;

ALTER TABLE public.corporate_orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can create corporate orders"
ON public.corporate_orders FOR INSERT
WITH CHECK (
  contact_name IS NOT NULL AND trim(contact_name) <> '' AND length(contact_name) <= 120
  AND contact_phone IS NOT NULL AND trim(contact_phone) <> '' AND length(contact_phone) <= 30
  AND people_count >= 1 AND people_count <= 5000
  AND (notes IS NULL OR length(notes) <= 2000)
);

CREATE POLICY "Public can view corporate orders"
ON public.corporate_orders FOR SELECT USING (true);

CREATE POLICY "Public can update corporate orders"
ON public.corporate_orders FOR UPDATE USING (true) WITH CHECK (true);

CREATE POLICY "Public can delete corporate orders"
ON public.corporate_orders FOR DELETE USING (true);

CREATE TRIGGER update_corporate_orders_updated_at
BEFORE UPDATE ON public.corporate_orders
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();