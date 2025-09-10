-- Insert sample participants for testing
INSERT INTO public.participants (name, points) VALUES
  ('আহমেদ রহমান', 950),
  ('ফাতিমা খাতুন', 875),
  ('মোহাম্মদ করিম', 820),
  ('রাশিদা বেগম', 780),
  ('তানভীর হাসান', 745),
  ('সাবিনা আক্তার', 690),
  ('রফিকুল ইসলাম', 650),
  ('নাসরিন সুলতানা', 620),
  ('কামরুল হক', 580),
  ('শাহানা পারভীন', 540)
ON CONFLICT (id) DO NOTHING;
