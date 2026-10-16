ALTER TABLE public.corporate_orders ADD COLUMN IF NOT EXISTS visitor_session_id uuid;
CREATE INDEX IF NOT EXISTS corporate_orders_visitor_session_id_idx ON public.corporate_orders(visitor_session_id);
CREATE INDEX IF NOT EXISTS corporate_orders_contact_phone_idx ON public.corporate_orders(contact_phone);