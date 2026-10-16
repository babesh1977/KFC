ALTER TABLE public.products
  ADD COLUMN IF NOT EXISTS sort_order integer NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS badge text;

WITH ord AS (
  SELECT id, row_number() OVER (PARTITION BY category_id ORDER BY ctid) AS rn
  FROM public.products
)
UPDATE public.products p SET sort_order = ord.rn FROM ord WHERE ord.id = p.id;

UPDATE public.products SET sort_order = 0 WHERE name_ar = 'عرض سوبر ستار';
UPDATE public.products SET badge = 'best' WHERE name_ar = 'عرض ماستي زنجر لشخصين';
UPDATE public.products SET badge = 'none' WHERE name_ar IN ('ليلة الدلو - ١٢ قطعة','عرض الوجبة الفردية','عرض ستربس ٦ قطع','ليلة الأجنحة','عرض الطلاب','عرض الأطفال ×٢');