CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END; $$;

CREATE TABLE public.categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name_ar text NOT NULL, name_en text NOT NULL, slug text NOT NULL UNIQUE,
  icon text, image_url text, parent_id uuid REFERENCES public.categories(id) ON DELETE SET NULL,
  sort_order integer NOT NULL DEFAULT 0, created_at timestamptz NOT NULL DEFAULT now());

CREATE TABLE public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid REFERENCES public.categories(id) ON DELETE SET NULL,
  name_ar text NOT NULL, name_en text NOT NULL, description_ar text, description_en text,
  price numeric NOT NULL DEFAULT 0, old_price numeric, image_url text, badge text, origin text, weight text,
  featured boolean NOT NULL DEFAULT false, in_stock boolean NOT NULL DEFAULT true,
  is_ai_generated_image boolean NOT NULL DEFAULT false, stock_quantity integer NOT NULL DEFAULT 100,
  low_stock_threshold integer NOT NULL DEFAULT 5, sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now());

CREATE TABLE public.product_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  image_url text NOT NULL, sort_order integer NOT NULL DEFAULT 0, created_at timestamptz NOT NULL DEFAULT now());

CREATE TABLE public.reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  customer_name text NOT NULL, rating integer NOT NULL DEFAULT 5, comment text, created_at timestamptz NOT NULL DEFAULT now());

CREATE TABLE public.coupons (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), code text NOT NULL UNIQUE,
  discount_percent numeric NOT NULL DEFAULT 0, active boolean NOT NULL DEFAULT true,
  expires_at timestamptz, created_at timestamptz NOT NULL DEFAULT now());

CREATE TABLE public.orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number text NOT NULL DEFAULT ('KFC-' || upper(substr(md5(random()::text),1,8))),
  customer_name text NOT NULL, customer_phone text NOT NULL, area text NOT NULL,
  block text, street text, building text, floor text, apartment text, notes text,
  location_label text, location_lat double precision, location_lng double precision,
  delivery_date date, delivery_window text, coupon_code text,
  payment_method text NOT NULL DEFAULT 'cash', status text NOT NULL DEFAULT 'pending',
  subtotal numeric NOT NULL DEFAULT 0, discount numeric NOT NULL DEFAULT 0,
  prep_fees numeric NOT NULL DEFAULT 0, total numeric NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now());

CREATE TABLE public.order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id uuid REFERENCES public.products(id) ON DELETE SET NULL,
  product_name_ar text NOT NULL, product_name_en text NOT NULL,
  quantity integer NOT NULL DEFAULT 1, unit_price numeric NOT NULL DEFAULT 0,
  preparations text[], created_at timestamptz NOT NULL DEFAULT now());

CREATE TABLE public.order_reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid REFERENCES public.orders(id) ON DELETE SET NULL, order_number text,
  customer_name text NOT NULL, customer_phone text, rating integer NOT NULL DEFAULT 5, comment text,
  photo_urls text[] NOT NULL DEFAULT '{}', published boolean NOT NULL DEFAULT false,
  visitor_session_id uuid, created_at timestamptz NOT NULL DEFAULT now());

CREATE TABLE public.payment_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text, customer_phone text, card_last4 text, metadata jsonb,
  payment_method text NOT NULL DEFAULT 'card', status text NOT NULL DEFAULT 'pending',
  step text NOT NULL DEFAULT 'start', total numeric,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now());

CREATE TABLE public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), name text NOT NULL, email text, phone text,
  subject text, message text NOT NULL, is_read boolean NOT NULL DEFAULT false,
  visitor_session_id uuid, created_at timestamptz NOT NULL DEFAULT now());

CREATE TABLE public.corporate_orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), company_name text,
  contact_name text NOT NULL, contact_phone text NOT NULL, contact_email text,
  event_type text NOT NULL DEFAULT 'corporate', people_count integer NOT NULL DEFAULT 20,
  delivery_date date NOT NULL, delivery_time text NOT NULL, area text, address text, package_id text,
  items jsonb NOT NULL DEFAULT '[]'::jsonb, estimated_total numeric NOT NULL DEFAULT 0, notes text,
  status text NOT NULL DEFAULT 'new', visitor_session_id uuid,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now());

CREATE TABLE public.driver_positions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  driver_name text, driver_phone text, lat double precision NOT NULL, lng double precision NOT NULL,
  heading double precision, speed_kmh double precision, updated_at timestamptz NOT NULL DEFAULT now());

CREATE TABLE public.stock_alerts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  contact text NOT NULL, contact_type text NOT NULL DEFAULT 'phone', lang text NOT NULL DEFAULT 'ar',
  notified boolean NOT NULL DEFAULT false, notified_at timestamptz, visitor_session_id uuid,
  created_at timestamptz NOT NULL DEFAULT now());

CREATE TABLE public.subscription_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), slug text NOT NULL UNIQUE,
  name_ar text NOT NULL, name_en text NOT NULL, description_ar text, description_en text,
  image_url text, frequency text NOT NULL DEFAULT 'weekly', base_price numeric NOT NULL DEFAULT 0,
  discount_percent numeric NOT NULL DEFAULT 0, items jsonb NOT NULL DEFAULT '[]'::jsonb,
  active boolean NOT NULL DEFAULT true, sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now());

CREATE TABLE public.subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  plan_id uuid NOT NULL REFERENCES public.subscription_plans(id) ON DELETE CASCADE,
  customer_name text NOT NULL, customer_phone text NOT NULL, area text NOT NULL,
  block text, street text, building text, notes text,
  next_delivery_date date NOT NULL DEFAULT (current_date + 7), deliveries_count integer NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'active',
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now());

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['categories','products','product_images','reviews','coupons','orders','order_items','order_reviews','payment_sessions','contact_messages','corporate_orders','driver_positions','stock_alerts','subscription_plans','subscriptions']
  LOOP
    EXECUTE format('GRANT SELECT, INSERT, UPDATE, DELETE ON public.%I TO anon, authenticated', t);
    EXECUTE format('GRANT ALL ON public.%I TO service_role', t);
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format('CREATE POLICY "Public access" ON public.%I FOR ALL USING (true) WITH CHECK (true)', t);
  END LOOP;
  FOREACH t IN ARRAY ARRAY['products','orders','payment_sessions','corporate_orders','subscription_plans','subscriptions']
  LOOP
    EXECUTE format('CREATE TRIGGER %I BEFORE UPDATE ON public.%I FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column()', 'trg_'||t||'_updated_at', t);
  END LOOP;
  FOREACH t IN ARRAY ARRAY['payment_sessions','orders','order_items','contact_messages','subscriptions','stock_alerts','order_reviews','corporate_orders','driver_positions']
  LOOP
    EXECUTE format('ALTER TABLE public.%I REPLICA IDENTITY FULL', t);
    EXECUTE format('ALTER PUBLICATION supabase_realtime ADD TABLE public.%I', t);
  END LOOP;
END $$;