
-- Insert jobs with the provided existing customer_id in Supabase: 295205dc-bdcf-4298-a85b-048bebcdc759

insert into public.jobs (customer_id, title, description, category, location, price, duration, urgency, date_time, media_urls, status)
values
  ('295205dc-bdcf-4298-a85b-048bebcdc759', 'Fix leaking kitchen sink', 'The kitchen sink is leaking and needs urgent fixing.', 'Plumbing', 'Rose Hill', 'Rs 1200', '2 hours', 'Urgent', 'Tuesday 4pm', '{}', 'active'),
  ('295205dc-bdcf-4298-a85b-048bebcdc759', 'Paint bedroom', 'Repaint a medium-sized bedroom. Paint and materials provided.', 'Handyman', 'Vacoas', 'Rs 4500', '6 hours', 'Flexible', 'Saturday', '{}', 'active'),
  ('295205dc-bdcf-4298-a85b-048bebcdc759', 'Install solar water heater', 'Need a qualified electrician to install a solar water heater.', 'Electrical', 'Quatre Bornes', 'Rs 8000', '1 day', 'This week', 'Next Monday', '{}', 'active'),
  ('295205dc-bdcf-4298-a85b-048bebcdc759', 'Deep clean office', 'Full deep cleaning of a small office space, including carpet.', 'Cleaning', 'Port Louis', 'Rs 3500', '4 hours', 'Flexible', 'Friday morning', '{}', 'active'),
  ('295205dc-bdcf-4298-a85b-048bebcdc759', 'Fix garden fence', 'Several fence posts need to be repaired or replaced.', 'Handyman', 'Curepipe', 'Rs 2500', '5 hours', 'Flexible', 'End of month', '{}', 'active'),
  ('295205dc-bdcf-4298-a85b-048bebcdc759', 'Replace bathroom lights', 'Replace two broken lights and check wiring.', 'Electrical', 'Phoenix', 'Rs 600', '45 min', 'This week', 'Tomorrow evening', '{}', 'active'),
  ('295205dc-bdcf-4298-a85b-048bebcdc759', 'Move furniture', 'Assistance needed to move furniture between rooms.', 'Handyman', 'Ebene', 'Rs 2000', '3 hours', 'Flexible', 'This weekend', '{}', 'active'),
  ('295205dc-bdcf-4298-a85b-048bebcdc759', 'Spring clean apartment', 'Full spring cleaning of two bedroom apartment.', 'Cleaning', 'Rose Hill', 'Rs 2500', '5 hours', 'Flexible', 'Next week', '{}', 'active'),
  ('295205dc-bdcf-4298-a85b-048bebcdc759', 'Install light fixtures', 'Install new light fixtures in 3 rooms.', 'Electrical', 'Curepipe', 'Rs 1200', '1 hour', 'Flexible', 'Wednesday', '{}', 'active'),
  ('295205dc-bdcf-4298-a85b-048bebcdc759', 'Mow lawn', 'Need lawn mowing and some basic gardening.', 'Handyman', 'Vacoas', 'Rs 700', '1 hour', 'Flexible', 'This Friday', '{}', 'active');
