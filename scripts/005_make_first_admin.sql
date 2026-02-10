-- Birinchi ro'yxatdan o'tgan foydalanuvchini admin qilib belgilash
-- Agar hali hech kim ro'yxatdan o'tmagan bo'lsa, avval sign-up qiling
-- keyin shu scriptni ishga tushiring

UPDATE public.profiles
SET role = 'admin'
WHERE created_at = (
  SELECT MIN(created_at) FROM public.profiles
);

-- Yoki barcha mavjud profillarni admin qilish (test uchun):
-- UPDATE public.profiles SET role = 'admin';
