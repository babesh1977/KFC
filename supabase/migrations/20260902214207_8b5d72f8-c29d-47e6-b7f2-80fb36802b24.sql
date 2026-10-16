DROP FUNCTION IF EXISTS public.apply_referral(text, text, uuid);
DROP FUNCTION IF EXISTS public.award_loyalty_points(text, integer, uuid, text);
DROP FUNCTION IF EXISTS public.get_or_create_referral_code(text);
DROP FUNCTION IF EXISTS public.issue_gift_card(numeric, text, text, text, text);
DROP FUNCTION IF EXISTS public.redeem_gift_card(text, numeric, uuid);