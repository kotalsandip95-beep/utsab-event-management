-- Sample data matching the demo records shown in the web prototype.
-- Run after schema.sql. Passwords here are placeholders, not real hashes.
USE utsav_db;

INSERT INTO Users (name, email, password_hash, role) VALUES
('Admin User',     'admin@utsav.com',     'placeholder_hash', 'Admin'),
('Organiser User', 'organiser@utsav.com', 'placeholder_hash', 'Organiser'),
('Riya',  'riya@example.com',  'placeholder_hash', 'Attendee'),
('Arjun', 'arjun@example.com', 'placeholder_hash', 'Attendee'),
('Meera', 'meera@example.com', 'placeholder_hash', 'Attendee'),
('Sana',  'sana@example.com',  'placeholder_hash', 'Attendee'),
('Dev',   'dev@example.com',   'placeholder_hash', 'Attendee');

INSERT INTO Events (title, event_type, event_date, venue, capacity, budget, organiser_id) VALUES
('Durga Puja Celebration',   'Festival',     '2026-10-18', 'Community Hall, Kolkata',     150, 200000, 2),
('Annual College Fest',      'College fest', '2026-12-05', 'Brainware University Ground',   3, 120000, 2),
('Sharma Wedding Reception', 'Wedding',      '2027-01-22', 'Lake View Banquet',           200, 450000, 2);

INSERT INTO Registrations (event_id, user_id) VALUES (1,3), (1,4), (1,5), (2,6), (2,7);

INSERT INTO Vendors (name, category, phone) VALUES
('Annapurna Caterers', 'Catering',   '98300 11122'),
('Rang Decorators',    'Decoration', '98310 22233'),
('SoundWave Systems',  'Sound',      '98320 33344');

INSERT INTO EventVendor (event_id, vendor_id) VALUES (1,1), (1,2), (2,3);

INSERT INTO Expenses (event_id, category, amount, expense_date) VALUES
(1, 'Decoration', 60000, '2026-10-01'),
(1, 'Catering',   90000, '2026-10-05'),
(2, 'Sound',      35000, '2026-11-20'),
(3, 'Venue',     150000, '2026-12-01');

INSERT INTO Tasks (event_id, description, status) VALUES
(1, 'Book idol and pandal',         'Completed'),
(1, 'Confirm cultural programme',   'Pending'),
(2, 'Finalise artist lineup',       'Pending'),
(2, 'Print passes',                 'Pending'),
(3, 'Send invitations',             'Completed');
